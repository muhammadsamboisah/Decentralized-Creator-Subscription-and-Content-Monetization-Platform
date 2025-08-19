import { describe, expect, it, beforeEach } from "vitest";
import { Cl } from "@stacks/transactions";

const accounts = simnet.getAccounts();
const deployer = accounts.get("deployer")!;
const creator1 = accounts.get("wallet_1")!;
const creator2 = accounts.get("wallet_2")!;
const fan1 = accounts.get("wallet_3")!;

describe("Creator Platform Contract", () => {
  beforeEach(() => {
    // Reset simnet state before each test
  });

  describe("Creator Profile Management", () => {
    it("should allow creator to register a profile", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("alice.btc"),
          Cl.stringUtf8("Digital artist creating NFT collections"),
          Cl.stringAscii("https://example.com/avatar.jpg"),
          Cl.stringAscii("twitter:@alice,instagram:@alice_art")
        ],
        creator1
      );

      expect(result).toBeOk(Cl.bool(true));
    });

    it("should store creator profile data correctly", () => {
      // Register profile
      simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("bob.btc"),
          Cl.stringUtf8("Music producer and composer"),
          Cl.stringAscii("https://example.com/bob-avatar.jpg"),
          Cl.stringAscii("spotify:@bob_music,youtube:@bobmusic")
        ],
        creator1
      );

      // Retrieve profile
      const { result } = simnet.callReadOnlyFn(
        "creator-platform",
        "get-creator-profile",
        [Cl.principal(creator1)],
        creator1
      );

      expect(result).toBeSome(
        Cl.tuple({
          "bns-name": Cl.stringAscii("bob.btc"),
          "bio": Cl.stringUtf8("Music producer and composer"),
          "avatar-url": Cl.stringAscii("https://example.com/bob-avatar.jpg"),
          "social-links": Cl.stringAscii("spotify:@bob_music,youtube:@bobmusic"),
          "created-at": Cl.uint(2), // Block height when created
          "is-active": Cl.bool(true)
        })
      );
    });

    it("should allow updating existing profile", () => {
      // Register initial profile
      simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("charlie.btc"),
          Cl.stringUtf8("Writer and blogger"),
          Cl.stringAscii("https://example.com/charlie1.jpg"),
          Cl.stringAscii("medium:@charlie")
        ],
        creator1
      );

      // Update profile
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("charlie.btc"),
          Cl.stringUtf8("Writer, blogger, and podcast host"),
          Cl.stringAscii("https://example.com/charlie2.jpg"),
          Cl.stringAscii("medium:@charlie,podcast:@charlie_talks")
        ],
        creator1
      );

      expect(result).toBeOk(Cl.bool(true));

      // Verify updated data
      const profile = simnet.callReadOnlyFn(
        "creator-platform",
        "get-creator-profile",
        [Cl.principal(creator1)],
        creator1
      );

      expect(profile.result).toBeSome(
        Cl.tuple({
          "bns-name": Cl.stringAscii("charlie.btc"),
          "bio": Cl.stringUtf8("Writer, blogger, and podcast host"),
          "avatar-url": Cl.stringAscii("https://example.com/charlie2.jpg"),
          "social-links": Cl.stringAscii("medium:@charlie,podcast:@charlie_talks"),
          "created-at": Cl.uint(3), // Updated block height
          "is-active": Cl.bool(true)
        })
      );
    });

    it("should reject profile with empty BNS name", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii(""),
          Cl.stringUtf8("Some bio"),
          Cl.stringAscii("https://example.com/avatar.jpg"),
          Cl.stringAscii("twitter:@user")
        ],
        creator1
      );

      expect(result).toBeErr(Cl.uint(103)); // ERR_INVALID_TIER_DATA
    });

    it("should reject profile with empty bio", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("user.btc"),
          Cl.stringUtf8(""),
          Cl.stringAscii("https://example.com/avatar.jpg"),
          Cl.stringAscii("twitter:@user")
        ],
        creator1
      );

      expect(result).toBeErr(Cl.uint(103)); // ERR_INVALID_TIER_DATA
    });
  });

  describe("Subscription Tier Management", () => {
    beforeEach(() => {
      // Register a creator profile for tier tests
      simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("creator.btc"),
          Cl.stringUtf8("Content creator"),
          Cl.stringAscii("https://example.com/creator.jpg"),
          Cl.stringAscii("twitter:@creator")
        ],
        creator1
      );
    });

    it("should allow creator to create a subscription tier", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Basic Tier"),
          Cl.stringUtf8("Access to basic content and monthly updates"),
          Cl.uint(1000000), // 1 STX in microSTX
          Cl.stringUtf8("Monthly newsletter, Discord access, Early content access")
        ],
        creator1
      );

      expect(result).toBeOk(Cl.uint(1)); // First tier ID
    });

    it("should store tier data correctly", () => {
      // Create tier
      simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Premium Tier"),
          Cl.stringUtf8("Premium content with exclusive perks"),
          Cl.uint(5000000), // 5 STX in microSTX
          Cl.stringUtf8("All basic benefits plus: 1-on-1 calls, Custom content requests, Priority support")
        ],
        creator1
      );

      // Retrieve tier
      const { result } = simnet.callReadOnlyFn(
        "creator-platform",
        "get-subscription-tier",
        [Cl.uint(1)],
        creator1
      );

      expect(result).toBeSome(
        Cl.tuple({
          "creator": Cl.principal(creator1),
          "tier-name": Cl.stringUtf8("Premium Tier"),
          "description": Cl.stringUtf8("Premium content with exclusive perks"),
          "price-stx": Cl.uint(5000000),
          "benefits": Cl.stringUtf8("All basic benefits plus: 1-on-1 calls, Custom content requests, Priority support"),
          "created-at": Cl.uint(3), // Block height when created
          "is-active": Cl.bool(true)
        })
      );
    });

    it("should track creator's tier IDs", () => {
      // Create multiple tiers
      simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Basic"),
          Cl.stringUtf8("Basic tier"),
          Cl.uint(1000000),
          Cl.stringUtf8("Basic benefits")
        ],
        creator1
      );

      simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Premium"),
          Cl.stringUtf8("Premium tier"),
          Cl.uint(3000000),
          Cl.stringUtf8("Premium benefits")
        ],
        creator1
      );

      // Check tier IDs
      const { result } = simnet.callReadOnlyFn(
        "creator-platform",
        "get-creator-tiers",
        [Cl.principal(creator1)],
        creator1
      );

      expect(result).toBeList([Cl.uint(1), Cl.uint(2)]);
    });

    it("should reject tier creation without profile", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Basic Tier"),
          Cl.stringUtf8("Basic content"),
          Cl.uint(1000000),
          Cl.stringUtf8("Basic benefits")
        ],
        creator2 // Creator without profile
      );

      expect(result).toBeErr(Cl.uint(102)); // ERR_PROFILE_NOT_FOUND
    });

    it("should reject tier with empty name", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8(""),
          Cl.stringUtf8("Some description"),
          Cl.uint(1000000),
          Cl.stringUtf8("Some benefits")
        ],
        creator1
      );

      expect(result).toBeErr(Cl.uint(103)); // ERR_INVALID_TIER_DATA
    });

    it("should reject tier with zero price", () => {
      const { result } = simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Free Tier"),
          Cl.stringUtf8("Free content"),
          Cl.uint(0),
          Cl.stringUtf8("Free benefits")
        ],
        creator1
      );

      expect(result).toBeErr(Cl.uint(103)); // ERR_INVALID_TIER_DATA
    });

    it("should increment tier IDs correctly", () => {
      // Create first tier
      const result1 = simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Tier 1"),
          Cl.stringUtf8("First tier"),
          Cl.uint(1000000),
          Cl.stringUtf8("Benefits 1")
        ],
        creator1
      );

      expect(result1.result).toBeOk(Cl.uint(1));

      // Create second tier
      const result2 = simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Tier 2"),
          Cl.stringUtf8("Second tier"),
          Cl.uint(2000000),
          Cl.stringUtf8("Benefits 2")
        ],
        creator1
      );

      expect(result2.result).toBeOk(Cl.uint(2));
    });
  });

  describe("Read-only Functions", () => {
    beforeEach(() => {
      // Setup test data
      simnet.callPublicFn(
        "creator-platform",
        "register-creator-profile",
        [
          Cl.stringAscii("test-creator.btc"),
          Cl.stringUtf8("Test creator bio"),
          Cl.stringAscii("https://example.com/test.jpg"),
          Cl.stringAscii("twitter:@test")
        ],
        creator1
      );

      simnet.callPublicFn(
        "creator-platform",
        "create-subscription-tier",
        [
          Cl.stringUtf8("Test Tier"),
          Cl.stringUtf8("Test tier description"),
          Cl.uint(1500000),
          Cl.stringUtf8("Test benefits")
        ],
        creator1
      );
    });

    it("should return none for non-existent profile", () => {
      const { result } = simnet.callReadOnlyFn(
        "creator-platform",
        "get-creator-profile",
        [Cl.principal(creator2)],
        creator1
      );

      expect(result).toBeNone();
    });

    it("should return none for non-existent tier", () => {
      const { result } = simnet.callReadOnlyFn(
        "creator-platform",
        "get-subscription-tier",
        [Cl.uint(999)],
        creator1
      );

      expect(result).toBeNone();
    });

    it("should check creator existence correctly", () => {
      const existsResult = simnet.callReadOnlyFn(
        "creator-platform",
        "creator-exists",
        [Cl.principal(creator1)],
        creator1
      );

      const notExistsResult = simnet.callReadOnlyFn(
        "creator-platform",
        "creator-exists",
        [Cl.principal(creator2)],
        creator1
      );

      expect(existsResult.result).toBeBool(true);
      expect(notExistsResult.result).toBeBool(false);
    });

    it("should return empty list for creator with no tiers", () => {
      const { result } = simnet.callReadOnlyFn(
        "creator-platform",
        "get-creator-tiers",
        [Cl.principal(creator2)],
        creator1
      );

      expect(result).toBeList([]);
    });
  });
});