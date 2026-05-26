use anchor_lang::prelude::*;

#[account]
pub struct ProfessionalIdentity {
    pub authority: Pubkey,
    pub name: String,
    pub title: String,
    pub bio: String,
    pub avatar_uri: String,
    pub credentials_count: u32,
    pub skills_count: u32,
    pub created_at: i64,
    pub updated_at: i64,
    pub bump: u8,
}

impl ProfessionalIdentity {
    pub const MAX_NAME_LEN: usize = 64;
    pub const MAX_TITLE_LEN: usize = 64;
    pub const MAX_BIO_LEN: usize = 256;
    pub const MAX_URI_LEN: usize = 200;

    pub const SPACE: usize = 8
        + 32
        + (4 + Self::MAX_NAME_LEN)
        + (4 + Self::MAX_TITLE_LEN)
        + (4 + Self::MAX_BIO_LEN)
        + (4 + Self::MAX_URI_LEN)
        + 4
        + 4
        + 8
        + 8
        + 1;
}

#[account]
pub struct Certification {
    pub issuer: Pubkey,
    pub recipient: Pubkey,
    pub identity: Pubkey,
    pub title: String,
    pub description: String,
    pub metadata_uri: String,
    pub skill_tags: Vec<String>,
    pub issued_at: i64,
    pub is_valid: bool,
    pub cert_id: u32,
    pub bump: u8,
}

impl Certification {
    pub const MAX_TITLE_LEN: usize = 64;
    pub const MAX_DESC_LEN: usize = 256;
    pub const MAX_URI_LEN: usize = 200;
    pub const MAX_SKILL_TAGS: usize = 5;
    pub const MAX_SKILL_TAG_LEN: usize = 32;

    pub const SPACE: usize = 8
        + 32
        + 32
        + 32
        + (4 + Self::MAX_TITLE_LEN)
        + (4 + Self::MAX_DESC_LEN)
        + (4 + Self::MAX_URI_LEN)
        + (4 + Self::MAX_SKILL_TAGS * (4 + Self::MAX_SKILL_TAG_LEN))
        + 8
        + 1
        + 4
        + 1;
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq)]
pub enum SkillLevel {
    Beginner,
    Intermediate,
    Advanced,
    Expert,
}

#[account]
pub struct SkillVerification {
    pub identity: Pubkey,
    pub verifier: Pubkey,
    pub skill_name: String,
    pub level: SkillLevel,
    pub verified_at: i64,
    pub bump: u8,
}

impl SkillVerification {
    pub const MAX_SKILL_NAME_LEN: usize = 32;

    pub const SPACE: usize = 8
        + 32
        + 32
        + (4 + Self::MAX_SKILL_NAME_LEN)
        + 1
        + 8
        + 1;
}

#[account]
pub struct JobPosting {
    pub employer: Pubkey,
    pub title: String,
    pub description: String,
    pub company: String,
    pub required_skills: Vec<String>,
    pub is_active: bool,
    pub applications_count: u32,
    pub created_at: i64,
    pub job_id: u64,
    pub bump: u8,
}

impl JobPosting {
    pub const MAX_TITLE_LEN: usize = 64;
    pub const MAX_DESC_LEN: usize = 512;
    pub const MAX_COMPANY_LEN: usize = 64;
    pub const MAX_SKILLS: usize = 5;
    pub const MAX_SKILL_LEN: usize = 32;

    pub const SPACE: usize = 8
        + 32
        + (4 + Self::MAX_TITLE_LEN)
        + (4 + Self::MAX_DESC_LEN)
        + (4 + Self::MAX_COMPANY_LEN)
        + (4 + Self::MAX_SKILLS * (4 + Self::MAX_SKILL_LEN))
        + 1
        + 4
        + 8
        + 8
        + 1;
}

#[account]
pub struct ApplicationRecord {
    pub job: Pubkey,
    pub applicant_identity: Pubkey,
    pub applicant: Pubkey,
    pub applied_at: i64,
    pub bump: u8,
}

impl ApplicationRecord {
    pub const SPACE: usize = 8 + 32 + 32 + 32 + 8 + 1;
}
