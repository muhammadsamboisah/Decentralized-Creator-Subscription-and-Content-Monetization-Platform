;; Decentralized Creator Subscription Platform
;; Core smart contract for managing creator profiles and subscription tiers

;; Constants
(define-constant CONTRACT_OWNER tx-sender)
(define-constant ERR_UNAUTHORIZED (err u100))
(define-constant ERR_PROFILE_EXISTS (err u101))
(define-constant ERR_PROFILE_NOT_FOUND (err u102))
(define-constant ERR_INVALID_TIER_DATA (err u103))
(define-constant ERR_TIER_NOT_FOUND (err u104))

;; Data Variables
(define-data-var next-tier-id uint u1)

;; Data Maps
;; Creator profiles mapped by principal
(define-map creator-profiles
  principal
  {
    bns-name: (string-ascii 48),
    bio: (string-utf8 500),
    avatar-url: (string-ascii 256),
    social-links: (string-ascii 512),
    created-at: uint,
    is-active: bool
  }
)

;; Subscription tiers mapped by tier-id
(define-map subscription-tiers
  uint
  {
    creator: principal,
    tier-name: (string-utf8 100),
    description: (string-utf8 500),
    price-stx: uint,
    benefits: (string-utf8 1000),
    created-at: uint,
    is-active: bool
  }
)

;; Creator's tier IDs for easy lookup
(define-map creator-tier-ids
  principal
  (list 20 uint)
)

;; Public Functions

;; Register or update creator profile
(define-public (register-creator-profile 
  (bns-name (string-ascii 48))
  (bio (string-utf8 500))
  (avatar-url (string-ascii 256))
  (social-links (string-ascii 512))
)
  (let
    (
      (caller tx-sender)
      (current-block stacks-block-height)
    )
    ;; Validate input data
    (asserts! (> (len bns-name) u0) ERR_INVALID_TIER_DATA)
    (asserts! (> (len bio) u0) ERR_INVALID_TIER_DATA)
    
    ;; Create or update profile
    (map-set creator-profiles
      caller
      {
        bns-name: bns-name,
        bio: bio,
        avatar-url: avatar-url,
        social-links: social-links,
        created-at: current-block,
        is-active: true
      }
    )
    
    (ok true)
  )
)

;; Create a new subscription tier
(define-public (create-subscription-tier
  (tier-name (string-utf8 100))
  (description (string-utf8 500))
  (price-stx uint)
  (benefits (string-utf8 1000))
)
  (let
    (
      (caller tx-sender)
      (tier-id (var-get next-tier-id))
      (current-block stacks-block-height)
      (existing-tiers (default-to (list) (map-get? creator-tier-ids caller)))
    )
    ;; Validate creator has a profile
    (asserts! (is-some (map-get? creator-profiles caller)) ERR_PROFILE_NOT_FOUND)
    
    ;; Validate tier data
    (asserts! (> (len tier-name) u0) ERR_INVALID_TIER_DATA)
    (asserts! (> (len description) u0) ERR_INVALID_TIER_DATA)
    (asserts! (> price-stx u0) ERR_INVALID_TIER_DATA)
    (asserts! (> (len benefits) u0) ERR_INVALID_TIER_DATA)
    
    ;; Create the tier
    (map-set subscription-tiers
      tier-id
      {
        creator: caller,
        tier-name: tier-name,
        description: description,
        price-stx: price-stx,
        benefits: benefits,
        created-at: current-block,
        is-active: true
      }
    )
    
    ;; Add tier ID to creator's list
    (map-set creator-tier-ids
      caller
      (unwrap! (as-max-len? (append existing-tiers tier-id) u20) ERR_INVALID_TIER_DATA)
    )
    
    ;; Increment next tier ID
    (var-set next-tier-id (+ tier-id u1))
    
    (ok tier-id)
  )
)

;; Read-only Functions

;; Get creator profile
(define-read-only (get-creator-profile (creator principal))
  (map-get? creator-profiles creator)
)

;; Get subscription tier
(define-read-only (get-subscription-tier (tier-id uint))
  (map-get? subscription-tiers tier-id)
)

;; Get creator's tier IDs
(define-read-only (get-creator-tiers (creator principal))
  (default-to (list) (map-get? creator-tier-ids creator))
)

;; Get all tier details for a creator
(define-read-only (get-creator-tier-details (creator principal))
  (let
    (
      (tier-ids (get-creator-tiers creator))
    )
    (map get-subscription-tier tier-ids)
  )
)

;; Check if creator profile exists
(define-read-only (creator-exists (creator principal))
  (is-some (map-get? creator-profiles creator))
)