-- CreateEnum
CREATE TYPE "staging"."UserStatus" AS ENUM ('PENDING', 'INCOMPLETED', 'COMPLETED', 'BANNED');

-- CreateEnum
CREATE TYPE "staging"."SessionKind" AS ENUM ('MAGIC', 'REFRESH');

-- CreateEnum
CREATE TYPE "staging"."SessionStatus" AS ENUM ('PENDING', 'ACTIVE', 'USED', 'REVOKED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "staging"."CampaignStatus" AS ENUM ('DRAFT', 'ACTIVE', 'PAUSED', 'ENDED');

-- CreateEnum
CREATE TYPE "staging"."QrCodeStatus" AS ENUM ('ACTIVE', 'DISABLED');

-- CreateEnum
CREATE TYPE "staging"."QrHitResult" AS ENUM ('OK', 'BLOCKED', 'INVALID');

-- CreateEnum
CREATE TYPE "staging"."TradeStatus" AS ENUM ('OPEN', 'ACCEPTED', 'CANCELLED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "staging"."EventLogType" AS ENUM ('QR_HIT', 'REGISTER', 'PACK_OPENED', 'GAME_ENDED', 'TRADE_ACCEPTED', 'INVITE_ACCEPTED');

-- CreateEnum
CREATE TYPE "staging"."EventLogSource" AS ENUM ('WEB', 'GAME', 'API');

-- CreateTable
CREATE TABLE "staging"."users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "cpf" TEXT,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "status" "staging"."UserStatus" NOT NULL DEFAULT 'PENDING',
    "cpfHash" TEXT,
    "phone" TEXT,
    "lgpdAcceptedAt" TIMESTAMP(3),
    "lgpdVersion" TEXT,
    "imageUsageAcceptedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."roles" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."permissions" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."user_roles" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_roles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."role_permissions" (
    "id" TEXT NOT NULL,
    "roleId" TEXT NOT NULL,
    "permissionId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "role_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."user_tokens" (
    "id" TEXT NOT NULL,
    "user_id" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "expires_at" TIMESTAMP(3) NOT NULL,
    "used_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "kind" "staging"."SessionKind" NOT NULL,
    "status" "staging"."SessionStatus" NOT NULL,
    "email" TEXT,
    "tokenHash" TEXT,
    "refreshTokenHash" TEXT,
    "deviceIdHash" TEXT,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "attempts" INTEGER NOT NULL,
    "lockedUntil" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."campaigns" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "startsAt" TIMESTAMP(3) NOT NULL,
    "endsAt" TIMESTAMP(3) NOT NULL,
    "status" "staging"."CampaignStatus" NOT NULL,
    "config" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "campaigns_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."products" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "flavorCode" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."qr_codes" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "status" "staging"."QrCodeStatus" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "qr_codes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."qr_hits" (
    "id" TEXT NOT NULL,
    "qrCodeId" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "userId" TEXT,
    "deviceFingerprintHash" TEXT NOT NULL,
    "ipHash" TEXT,
    "userAgent" TEXT,
    "result" "staging"."QrHitResult" NOT NULL,
    "blockReason" TEXT,
    "blockedUntil" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "qr_hits_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."stickers" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "rarityWeight" INTEGER NOT NULL,
    "assetUrl" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "stickers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."pack_rules" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "stickersPerPack" INTEGER NOT NULL,
    "dailyLimitPerUser" INTEGER,
    "dailyLimitPerDevice" INTEGER,
    "weightOverrides" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pack_rules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."pack_opens" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "qrHitId" TEXT NOT NULL,
    "deviceFingerprintHash" TEXT NOT NULL,
    "idempotencyKey" TEXT NOT NULL,
    "openedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "pack_opens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."pack_open_items" (
    "id" TEXT NOT NULL,
    "packOpenId" TEXT NOT NULL,
    "stickerId" TEXT NOT NULL,
    "isNew" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pack_open_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."user_stickers" (
    "userId" TEXT NOT NULL,
    "stickerId" TEXT NOT NULL,
    "qty" INTEGER NOT NULL,
    "firstWonAt" TIMESTAMP(3) NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_stickers_pkey" PRIMARY KEY ("userId","stickerId")
);

-- CreateTable
CREATE TABLE "staging"."trades" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "createdByUserId" TEXT NOT NULL,
    "status" "staging"."TradeStatus" NOT NULL,
    "tradeCode" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."trade_items" (
    "id" TEXT NOT NULL,
    "tradeId" TEXT NOT NULL,
    "fromUserId" TEXT NOT NULL,
    "giveStickerId" TEXT NOT NULL,
    "giveQty" INTEGER NOT NULL,
    "wantStickerId" TEXT NOT NULL,
    "wantQty" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "trade_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."trade_accepts" (
    "id" TEXT NOT NULL,
    "tradeId" TEXT NOT NULL,
    "acceptedByUserId" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL,
    "snapshot" JSONB NOT NULL,

    CONSTRAINT "trade_accepts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."invites" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "inviterUserId" TEXT NOT NULL,
    "inviteCode" TEXT NOT NULL,
    "clicksCount" INTEGER NOT NULL,
    "acceptsCount" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "invites_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."invite_accepts" (
    "id" TEXT NOT NULL,
    "inviteId" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "invitedUserId" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "invite_accepts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."game_sessions" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL,
    "endedAt" TIMESTAMP(3),
    "score" INTEGER,
    "stats" JSONB,
    "integrityHash" TEXT,

    CONSTRAINT "game_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."leaderboard" (
    "campaignId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "bestScore" INTEGER NOT NULL,
    "bestAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "leaderboard_pkey" PRIMARY KEY ("campaignId","userId")
);

-- CreateTable
CREATE TABLE "staging"."achievements" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "rule" JSONB NOT NULL,
    "active" BOOLEAN NOT NULL,

    CONSTRAINT "achievements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "staging"."user_achievements" (
    "userId" TEXT NOT NULL,
    "achievementId" TEXT NOT NULL,
    "unlockedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_achievements_pkey" PRIMARY KEY ("userId","achievementId")
);

-- CreateTable
CREATE TABLE "staging"."event_logs" (
    "id" TEXT NOT NULL,
    "campaignId" TEXT NOT NULL,
    "userId" TEXT,
    "type" "staging"."EventLogType" NOT NULL,
    "metadata" JSONB NOT NULL,
    "source" "staging"."EventLogSource" NOT NULL,
    "requestId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "event_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "staging"."users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_cpfHash_key" ON "staging"."users"("cpfHash");

-- CreateIndex
CREATE UNIQUE INDEX "users_phone_key" ON "staging"."users"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "roles_name_key" ON "staging"."roles"("name");

-- CreateIndex
CREATE UNIQUE INDEX "permissions_name_key" ON "staging"."permissions"("name");

-- CreateIndex
CREATE UNIQUE INDEX "user_roles_userId_roleId_key" ON "staging"."user_roles"("userId", "roleId");

-- CreateIndex
CREATE UNIQUE INDEX "role_permissions_roleId_permissionId_key" ON "staging"."role_permissions"("roleId", "permissionId");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_tokenHash_key" ON "staging"."sessions"("tokenHash");

-- CreateIndex
CREATE UNIQUE INDEX "sessions_refreshTokenHash_key" ON "staging"."sessions"("refreshTokenHash");

-- CreateIndex
CREATE UNIQUE INDEX "campaigns_slug_key" ON "staging"."campaigns"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "qr_codes_code_key" ON "staging"."qr_codes"("code");

-- CreateIndex
CREATE UNIQUE INDEX "qr_codes_campaignId_productId_key" ON "staging"."qr_codes"("campaignId", "productId");

-- CreateIndex
CREATE UNIQUE INDEX "stickers_campaignId_code_key" ON "staging"."stickers"("campaignId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "pack_opens_qrHitId_key" ON "staging"."pack_opens"("qrHitId");

-- CreateIndex
CREATE UNIQUE INDEX "pack_opens_idempotencyKey_key" ON "staging"."pack_opens"("idempotencyKey");

-- CreateIndex
CREATE UNIQUE INDEX "trades_tradeCode_key" ON "staging"."trades"("tradeCode");

-- CreateIndex
CREATE UNIQUE INDEX "invites_inviteCode_key" ON "staging"."invites"("inviteCode");

-- CreateIndex
CREATE UNIQUE INDEX "achievements_campaignId_code_key" ON "staging"."achievements"("campaignId", "code");

-- AddForeignKey
ALTER TABLE "staging"."user_roles" ADD CONSTRAINT "user_roles_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."user_roles" ADD CONSTRAINT "user_roles_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "staging"."roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."role_permissions" ADD CONSTRAINT "role_permissions_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "staging"."roles"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."role_permissions" ADD CONSTRAINT "role_permissions_permissionId_fkey" FOREIGN KEY ("permissionId") REFERENCES "staging"."permissions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."user_tokens" ADD CONSTRAINT "user_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."sessions" ADD CONSTRAINT "sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."qr_codes" ADD CONSTRAINT "qr_codes_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."qr_codes" ADD CONSTRAINT "qr_codes_productId_fkey" FOREIGN KEY ("productId") REFERENCES "staging"."products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."qr_hits" ADD CONSTRAINT "qr_hits_qrCodeId_fkey" FOREIGN KEY ("qrCodeId") REFERENCES "staging"."qr_codes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."qr_hits" ADD CONSTRAINT "qr_hits_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."qr_hits" ADD CONSTRAINT "qr_hits_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."stickers" ADD CONSTRAINT "stickers_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."stickers" ADD CONSTRAINT "stickers_productId_fkey" FOREIGN KEY ("productId") REFERENCES "staging"."products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_rules" ADD CONSTRAINT "pack_rules_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_rules" ADD CONSTRAINT "pack_rules_productId_fkey" FOREIGN KEY ("productId") REFERENCES "staging"."products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_opens" ADD CONSTRAINT "pack_opens_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_opens" ADD CONSTRAINT "pack_opens_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_opens" ADD CONSTRAINT "pack_opens_qrHitId_fkey" FOREIGN KEY ("qrHitId") REFERENCES "staging"."qr_hits"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_open_items" ADD CONSTRAINT "pack_open_items_packOpenId_fkey" FOREIGN KEY ("packOpenId") REFERENCES "staging"."pack_opens"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."pack_open_items" ADD CONSTRAINT "pack_open_items_stickerId_fkey" FOREIGN KEY ("stickerId") REFERENCES "staging"."stickers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."user_stickers" ADD CONSTRAINT "user_stickers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."user_stickers" ADD CONSTRAINT "user_stickers_stickerId_fkey" FOREIGN KEY ("stickerId") REFERENCES "staging"."stickers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trades" ADD CONSTRAINT "trades_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trades" ADD CONSTRAINT "trades_createdByUserId_fkey" FOREIGN KEY ("createdByUserId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trade_items" ADD CONSTRAINT "trade_items_tradeId_fkey" FOREIGN KEY ("tradeId") REFERENCES "staging"."trades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trade_items" ADD CONSTRAINT "trade_items_fromUserId_fkey" FOREIGN KEY ("fromUserId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trade_items" ADD CONSTRAINT "trade_items_giveStickerId_fkey" FOREIGN KEY ("giveStickerId") REFERENCES "staging"."stickers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trade_items" ADD CONSTRAINT "trade_items_wantStickerId_fkey" FOREIGN KEY ("wantStickerId") REFERENCES "staging"."stickers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trade_accepts" ADD CONSTRAINT "trade_accepts_tradeId_fkey" FOREIGN KEY ("tradeId") REFERENCES "staging"."trades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."trade_accepts" ADD CONSTRAINT "trade_accepts_acceptedByUserId_fkey" FOREIGN KEY ("acceptedByUserId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."invites" ADD CONSTRAINT "invites_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."invites" ADD CONSTRAINT "invites_inviterUserId_fkey" FOREIGN KEY ("inviterUserId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."invite_accepts" ADD CONSTRAINT "invite_accepts_inviteId_fkey" FOREIGN KEY ("inviteId") REFERENCES "staging"."invites"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."invite_accepts" ADD CONSTRAINT "invite_accepts_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."invite_accepts" ADD CONSTRAINT "invite_accepts_invitedUserId_fkey" FOREIGN KEY ("invitedUserId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."game_sessions" ADD CONSTRAINT "game_sessions_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."game_sessions" ADD CONSTRAINT "game_sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."leaderboard" ADD CONSTRAINT "leaderboard_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."leaderboard" ADD CONSTRAINT "leaderboard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."achievements" ADD CONSTRAINT "achievements_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."user_achievements" ADD CONSTRAINT "user_achievements_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."user_achievements" ADD CONSTRAINT "user_achievements_achievementId_fkey" FOREIGN KEY ("achievementId") REFERENCES "staging"."achievements"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."event_logs" ADD CONSTRAINT "event_logs_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "staging"."campaigns"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staging"."event_logs" ADD CONSTRAINT "event_logs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "staging"."users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
