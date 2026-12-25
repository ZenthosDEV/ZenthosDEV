import NextAuth from "next-auth";
import Discord from "next-auth/providers/discord";

function getAllowedWebmasterIds(): Set<string> {
  const raw = process.env.DISCORD_WEBMASTER_IDS ?? "";
  return new Set(
    raw
      .split(",")
      .map((id) => id.trim())
      .filter(Boolean)
  );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  // Discord returns an `iss` parameter on the callback; it must match this value.
  providers: [Discord({ issuer: "https://discord.com" })],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/account",
    error: "/account",
  },
  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider !== "discord") {
        return "/account?error=Unauthorized";
      }

      const discordId =
        (typeof profile?.id === "string" ? profile.id : undefined) ??
        account.providerAccountId;

      const allowedIds = getAllowedWebmasterIds();
      if (!discordId || !allowedIds.has(discordId)) {
        return "/account?error=Unauthorized";
      }

      return true;
    },
    async jwt({ token, account, profile }) {
      if (account?.provider === "discord") {
        const discordId =
          (typeof profile?.id === "string" ? profile.id : undefined) ??
          account.providerAccountId;
        if (discordId) {
          token.discordId = discordId;
          token.role = "webmaster";
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.role === "webmaster") {
        session.user.discordId =
          typeof token.discordId === "string" ? token.discordId : undefined;
        session.user.role = token.role;
      }
      return session;
    },
  },
});
