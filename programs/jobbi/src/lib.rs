use anchor_lang::prelude::*;

pub mod errors;
pub mod instructions;
pub mod state;

use instructions::*;

// TODO: Reemplazar con tu program ID generado por `anchor keys list`
declare_id!("AYcZfVgRXxEB6h7dzeUt1MbvEpB71LuEYMAjZNBzD4tE");

#[program]
pub mod jobbi {
    use super::*;

    pub fn create_identity(
        ctx: Context<CreateIdentity>,
        name: String,
        title: String,
        bio: String,
        avatar_uri: String,
    ) -> Result<()> {
        instructions::identity::create_identity(ctx, name, title, bio, avatar_uri)
    }

    pub fn update_identity(
        ctx: Context<UpdateIdentity>,
        name: Option<String>,
        title: Option<String>,
        bio: Option<String>,
        avatar_uri: Option<String>,
    ) -> Result<()> {
        instructions::identity::update_identity(ctx, name, title, bio, avatar_uri)
    }

    pub fn issue_certification(
        ctx: Context<IssueCertification>,
        title: String,
        description: String,
        metadata_uri: String,
        skill_tags: Vec<String>,
    ) -> Result<()> {
        instructions::certification::issue_certification(ctx, title, description, metadata_uri, skill_tags)
    }

    pub fn revoke_certification(ctx: Context<RevokeCertification>) -> Result<()> {
        instructions::certification::revoke_certification(ctx)
    }

    pub fn verify_skill(
        ctx: Context<VerifySkill>,
        skill_name: String,
        level: u8,
    ) -> Result<()> {
        instructions::skill::verify_skill(ctx, skill_name, level)
    }

    pub fn create_job_posting(
        ctx: Context<CreateJobPosting>,
        title: String,
        description: String,
        company: String,
        required_skills: Vec<String>,
        job_id: u64,
    ) -> Result<()> {
        instructions::job::create_job_posting(ctx, title, description, company, required_skills, job_id)
    }

    pub fn apply_to_job(ctx: Context<ApplyToJob>) -> Result<()> {
        instructions::job::apply_to_job(ctx)
    }

    pub fn close_job_posting(ctx: Context<CloseJobPosting>) -> Result<()> {
        instructions::job::close_job_posting(ctx)
    }
}
