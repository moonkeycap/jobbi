use anchor_lang::prelude::*;
use crate::errors::JobbiError;
use crate::state::ProfessionalIdentity;

#[derive(Accounts)]
pub struct CreateIdentity<'info> {
    #[account(
        init,
        payer = authority,
        space = ProfessionalIdentity::SPACE,
        seeds = [b"identity", authority.key().as_ref()],
        bump
    )]
    pub identity: Account<'info, ProfessionalIdentity>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn create_identity(
    ctx: Context<CreateIdentity>,
    name: String,
    title: String,
    bio: String,
    avatar_uri: String,
) -> Result<()> {
    require!(name.len() <= ProfessionalIdentity::MAX_NAME_LEN, JobbiError::NameTooLong);
    require!(title.len() <= ProfessionalIdentity::MAX_TITLE_LEN, JobbiError::TitleTooLong);
    require!(bio.len() <= ProfessionalIdentity::MAX_BIO_LEN, JobbiError::BioTooLong);
    require!(avatar_uri.len() <= ProfessionalIdentity::MAX_URI_LEN, JobbiError::UriTooLong);

    let identity = &mut ctx.accounts.identity;
    let clock = Clock::get()?;

    identity.authority = ctx.accounts.authority.key();
    identity.name = name;
    identity.title = title;
    identity.bio = bio;
    identity.avatar_uri = avatar_uri;
    identity.credentials_count = 0;
    identity.skills_count = 0;
    identity.created_at = clock.unix_timestamp;
    identity.updated_at = clock.unix_timestamp;
    identity.bump = ctx.bumps.identity;

    Ok(())
}

#[derive(Accounts)]
pub struct UpdateIdentity<'info> {
    #[account(
        mut,
        seeds = [b"identity", authority.key().as_ref()],
        bump = identity.bump,
        has_one = authority
    )]
    pub identity: Account<'info, ProfessionalIdentity>,
    pub authority: Signer<'info>,
}

pub fn update_identity(
    ctx: Context<UpdateIdentity>,
    name: Option<String>,
    title: Option<String>,
    bio: Option<String>,
    avatar_uri: Option<String>,
) -> Result<()> {
    let identity = &mut ctx.accounts.identity;
    let clock = Clock::get()?;

    if let Some(name) = name {
        require!(name.len() <= ProfessionalIdentity::MAX_NAME_LEN, JobbiError::NameTooLong);
        identity.name = name;
    }
    if let Some(title) = title {
        require!(title.len() <= ProfessionalIdentity::MAX_TITLE_LEN, JobbiError::TitleTooLong);
        identity.title = title;
    }
    if let Some(bio) = bio {
        require!(bio.len() <= ProfessionalIdentity::MAX_BIO_LEN, JobbiError::BioTooLong);
        identity.bio = bio;
    }
    if let Some(avatar_uri) = avatar_uri {
        require!(avatar_uri.len() <= ProfessionalIdentity::MAX_URI_LEN, JobbiError::UriTooLong);
        identity.avatar_uri = avatar_uri;
    }

    identity.updated_at = clock.unix_timestamp;

    Ok(())
}
