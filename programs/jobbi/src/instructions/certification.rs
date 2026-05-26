use anchor_lang::prelude::*;
use crate::errors::JobbiError;
use crate::state::{Certification, ProfessionalIdentity};

#[derive(Accounts)]
pub struct IssueCertification<'info> {
    #[account(
        init,
        payer = issuer,
        space = Certification::SPACE,
        seeds = [
            b"cert",
            recipient_identity.key().as_ref(),
            &recipient_identity.credentials_count.to_le_bytes()
        ],
        bump
    )]
    pub certification: Account<'info, Certification>,
    #[account(
        mut,
        seeds = [b"identity", recipient.key().as_ref()],
        bump = recipient_identity.bump,
    )]
    pub recipient_identity: Account<'info, ProfessionalIdentity>,
    /// CHECK: The recipient wallet address, validated by identity PDA seeds
    pub recipient: UncheckedAccount<'info>,
    #[account(mut)]
    pub issuer: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn issue_certification(
    ctx: Context<IssueCertification>,
    title: String,
    description: String,
    metadata_uri: String,
    skill_tags: Vec<String>,
) -> Result<()> {
    require!(title.len() <= Certification::MAX_TITLE_LEN, JobbiError::TitleTooLong);
    require!(description.len() <= Certification::MAX_DESC_LEN, JobbiError::DescriptionTooLong);
    require!(metadata_uri.len() <= Certification::MAX_URI_LEN, JobbiError::UriTooLong);
    require!(skill_tags.len() <= Certification::MAX_SKILL_TAGS, JobbiError::TooManySkillTags);

    for tag in &skill_tags {
        require!(tag.len() <= Certification::MAX_SKILL_TAG_LEN, JobbiError::SkillTagTooLong);
    }

    let identity = &mut ctx.accounts.recipient_identity;
    let cert = &mut ctx.accounts.certification;
    let clock = Clock::get()?;

    cert.issuer = ctx.accounts.issuer.key();
    cert.recipient = ctx.accounts.recipient.key();
    cert.identity = identity.key();
    cert.title = title;
    cert.description = description;
    cert.metadata_uri = metadata_uri;
    cert.skill_tags = skill_tags;
    cert.issued_at = clock.unix_timestamp;
    cert.is_valid = true;
    cert.cert_id = identity.credentials_count;
    cert.bump = ctx.bumps.certification;

    identity.credentials_count = identity.credentials_count.checked_add(1).unwrap();
    identity.updated_at = clock.unix_timestamp;

    Ok(())
}

#[derive(Accounts)]
pub struct RevokeCertification<'info> {
    #[account(
        mut,
        has_one = issuer,
        constraint = certification.is_valid @ JobbiError::CertificationAlreadyRevoked
    )]
    pub certification: Account<'info, Certification>,
    pub issuer: Signer<'info>,
}

pub fn revoke_certification(ctx: Context<RevokeCertification>) -> Result<()> {
    ctx.accounts.certification.is_valid = false;
    Ok(())
}
