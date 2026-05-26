use anchor_lang::prelude::*;

#[error_code]
pub enum JobbiError {
    #[msg("Name exceeds maximum length of 64 characters")]
    NameTooLong,
    #[msg("Title exceeds maximum length of 64 characters")]
    TitleTooLong,
    #[msg("Bio exceeds maximum length of 256 characters")]
    BioTooLong,
    #[msg("URI exceeds maximum length of 200 characters")]
    UriTooLong,
    #[msg("Description exceeds maximum length of 256 characters")]
    DescriptionTooLong,
    #[msg("Job description exceeds maximum length of 512 characters")]
    JobDescriptionTooLong,
    #[msg("Company name exceeds maximum length of 64 characters")]
    CompanyTooLong,
    #[msg("Too many skill tags (maximum 5)")]
    TooManySkillTags,
    #[msg("Skill tag exceeds maximum length of 32 characters")]
    SkillTagTooLong,
    #[msg("Skill name exceeds maximum length of 32 characters")]
    SkillNameTooLong,
    #[msg("Invalid skill level (must be 0-3)")]
    InvalidSkillLevel,
    #[msg("Certification has already been revoked")]
    CertificationAlreadyRevoked,
    #[msg("Job posting is not active")]
    JobNotActive,
}
