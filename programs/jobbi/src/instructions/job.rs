use anchor_lang::prelude::*;
use crate::errors::JobbiError;
use crate::state::{ApplicationRecord, JobPosting, ProfessionalIdentity};

#[derive(Accounts)]
#[instruction(title: String, description: String, company: String, required_skills: Vec<String>, job_id: u64)]
pub struct CreateJobPosting<'info> {
    #[account(
        init,
        payer = employer,
        space = JobPosting::SPACE,
        seeds = [b"job", employer.key().as_ref(), &job_id.to_le_bytes()],
        bump
    )]
    pub job_posting: Account<'info, JobPosting>,
    #[account(mut)]
    pub employer: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn create_job_posting(
    ctx: Context<CreateJobPosting>,
    title: String,
    description: String,
    company: String,
    required_skills: Vec<String>,
    job_id: u64,
) -> Result<()> {
    require!(title.len() <= JobPosting::MAX_TITLE_LEN, JobbiError::TitleTooLong);
    require!(description.len() <= JobPosting::MAX_DESC_LEN, JobbiError::JobDescriptionTooLong);
    require!(company.len() <= JobPosting::MAX_COMPANY_LEN, JobbiError::CompanyTooLong);
    require!(required_skills.len() <= JobPosting::MAX_SKILLS, JobbiError::TooManySkillTags);

    for skill in &required_skills {
        require!(skill.len() <= JobPosting::MAX_SKILL_LEN, JobbiError::SkillTagTooLong);
    }

    let job = &mut ctx.accounts.job_posting;
    let clock = Clock::get()?;

    job.employer = ctx.accounts.employer.key();
    job.title = title;
    job.description = description;
    job.company = company;
    job.required_skills = required_skills;
    job.is_active = true;
    job.applications_count = 0;
    job.created_at = clock.unix_timestamp;
    job.job_id = job_id;
    job.bump = ctx.bumps.job_posting;

    Ok(())
}

#[derive(Accounts)]
pub struct ApplyToJob<'info> {
    #[account(
        init,
        payer = applicant,
        space = ApplicationRecord::SPACE,
        seeds = [
            b"application",
            job_posting.key().as_ref(),
            applicant_identity.key().as_ref()
        ],
        bump
    )]
    pub application: Account<'info, ApplicationRecord>,
    #[account(
        mut,
        constraint = job_posting.is_active @ JobbiError::JobNotActive
    )]
    pub job_posting: Account<'info, JobPosting>,
    #[account(
        seeds = [b"identity", applicant.key().as_ref()],
        bump = applicant_identity.bump,
    )]
    pub applicant_identity: Account<'info, ProfessionalIdentity>,
    #[account(mut)]
    pub applicant: Signer<'info>,
    pub system_program: Program<'info, System>,
}

pub fn apply_to_job(ctx: Context<ApplyToJob>) -> Result<()> {
    let app = &mut ctx.accounts.application;
    let job = &mut ctx.accounts.job_posting;
    let clock = Clock::get()?;

    app.job = job.key();
    app.applicant_identity = ctx.accounts.applicant_identity.key();
    app.applicant = ctx.accounts.applicant.key();
    app.applied_at = clock.unix_timestamp;
    app.bump = ctx.bumps.application;

    job.applications_count = job.applications_count.checked_add(1).unwrap();

    Ok(())
}

#[derive(Accounts)]
pub struct CloseJobPosting<'info> {
    #[account(
        mut,
        has_one = employer,
        constraint = job_posting.is_active @ JobbiError::JobNotActive
    )]
    pub job_posting: Account<'info, JobPosting>,
    pub employer: Signer<'info>,
}

pub fn close_job_posting(ctx: Context<CloseJobPosting>) -> Result<()> {
    ctx.accounts.job_posting.is_active = false;
    Ok(())
}
