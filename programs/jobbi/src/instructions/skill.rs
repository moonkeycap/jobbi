use anchor_lang::prelude::*;
use crate::errors::JobbiError;
use crate::state::{ProfessionalIdentity, SkillLevel, SkillVerification};

#[derive(Accounts)]
#[instruction(skill_name: String)]
pub struct VerifySkill<'info> {
    #[account(
        init,
        payer = verifier,
        space = SkillVerification::SPACE,
        seeds = [
            b"skill",
            identity.key().as_ref(),
            skill_name.as_bytes()
        ],
        bump
    )]
    pub skill_verification: Account<'info, SkillVerification>,
    #[account(
        mut,
        seeds = [b"identity", identity_owner.key().as_ref()],
        bump = identity.bump,
    )]
    pub identity: Account<'info, ProfessionalIdentity>,
    /// CHECK: The identity owner's wallet, validated by identity PDA seeds
    pub identity_owner: UncheckedAccount<'info>,
    #[account(mut)]
    pub verifier: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn verify_skill(
    ctx: Context<VerifySkill>,
    skill_name: String,
    level: u8,
) -> Result<()> {
    require!(
        skill_name.len() <= SkillVerification::MAX_SKILL_NAME_LEN,
        JobbiError::SkillNameTooLong
    );

    let skill_level = match level {
        0 => SkillLevel::Beginner,
        1 => SkillLevel::Intermediate,
        2 => SkillLevel::Advanced,
        3 => SkillLevel::Expert,
        _ => return Err(JobbiError::InvalidSkillLevel.into()),
    };

    let skill = &mut ctx.accounts.skill_verification;
    let identity = &mut ctx.accounts.identity;
    let clock = Clock::get()?;

    skill.identity = identity.key();
    skill.verifier = ctx.accounts.verifier.key();
    skill.skill_name = skill_name;
    skill.level = skill_level;
    skill.verified_at = clock.unix_timestamp;
    skill.bump = ctx.bumps.skill_verification;

    identity.skills_count = identity.skills_count.checked_add(1).unwrap();
    identity.updated_at = clock.unix_timestamp;

    Ok(())
}
