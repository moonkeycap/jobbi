export type Jobbi = {
  version: "0.1.0";
  name: "jobbi";
  instructions: [
    {
      name: "createIdentity";
      accounts: [
        { name: "identity"; isMut: true; isSigner: false },
        { name: "authority"; isMut: true; isSigner: true },
        { name: "systemProgram"; isMut: false; isSigner: false }
      ];
      args: [
        { name: "name"; type: "string" },
        { name: "title"; type: "string" },
        { name: "bio"; type: "string" },
        { name: "avatarUri"; type: "string" }
      ];
    },
    {
      name: "updateIdentity";
      accounts: [
        { name: "identity"; isMut: true; isSigner: false },
        { name: "authority"; isMut: false; isSigner: true }
      ];
      args: [
        { name: "name"; type: { option: "string" } },
        { name: "title"; type: { option: "string" } },
        { name: "bio"; type: { option: "string" } },
        { name: "avatarUri"; type: { option: "string" } }
      ];
    },
    {
      name: "issueCertification";
      accounts: [
        { name: "certification"; isMut: true; isSigner: false },
        { name: "recipientIdentity"; isMut: true; isSigner: false },
        { name: "recipient"; isMut: false; isSigner: false },
        { name: "issuer"; isMut: true; isSigner: true },
        { name: "systemProgram"; isMut: false; isSigner: false }
      ];
      args: [
        { name: "title"; type: "string" },
        { name: "description"; type: "string" },
        { name: "metadataUri"; type: "string" },
        { name: "skillTags"; type: { vec: "string" } }
      ];
    },
    {
      name: "revokeCertification";
      accounts: [
        { name: "certification"; isMut: true; isSigner: false },
        { name: "issuer"; isMut: false; isSigner: true }
      ];
      args: [];
    },
    {
      name: "verifySkill";
      accounts: [
        { name: "skillVerification"; isMut: true; isSigner: false },
        { name: "identity"; isMut: true; isSigner: false },
        { name: "identityOwner"; isMut: false; isSigner: false },
        { name: "verifier"; isMut: true; isSigner: true },
        { name: "systemProgram"; isMut: false; isSigner: false }
      ];
      args: [
        { name: "skillName"; type: "string" },
        { name: "level"; type: "u8" }
      ];
    },
    {
      name: "createJobPosting";
      accounts: [
        { name: "jobPosting"; isMut: true; isSigner: false },
        { name: "employer"; isMut: true; isSigner: true },
        { name: "systemProgram"; isMut: false; isSigner: false }
      ];
      args: [
        { name: "title"; type: "string" },
        { name: "description"; type: "string" },
        { name: "company"; type: "string" },
        { name: "requiredSkills"; type: { vec: "string" } },
        { name: "jobId"; type: "u64" }
      ];
    },
    {
      name: "applyToJob";
      accounts: [
        { name: "application"; isMut: true; isSigner: false },
        { name: "jobPosting"; isMut: true; isSigner: false },
        { name: "applicantIdentity"; isMut: false; isSigner: false },
        { name: "applicant"; isMut: true; isSigner: true },
        { name: "systemProgram"; isMut: false; isSigner: false }
      ];
      args: [];
    },
    {
      name: "closeJobPosting";
      accounts: [
        { name: "jobPosting"; isMut: true; isSigner: false },
        { name: "employer"; isMut: false; isSigner: true }
      ];
      args: [];
    }
  ];
  accounts: [
    {
      name: "professionalIdentity";
      type: {
        kind: "struct";
        fields: [
          { name: "authority"; type: "publicKey" },
          { name: "name"; type: "string" },
          { name: "title"; type: "string" },
          { name: "bio"; type: "string" },
          { name: "avatarUri"; type: "string" },
          { name: "credentialsCount"; type: "u32" },
          { name: "skillsCount"; type: "u32" },
          { name: "createdAt"; type: "i64" },
          { name: "updatedAt"; type: "i64" },
          { name: "bump"; type: "u8" }
        ];
      };
    },
    {
      name: "certification";
      type: {
        kind: "struct";
        fields: [
          { name: "issuer"; type: "publicKey" },
          { name: "recipient"; type: "publicKey" },
          { name: "identity"; type: "publicKey" },
          { name: "title"; type: "string" },
          { name: "description"; type: "string" },
          { name: "metadataUri"; type: "string" },
          { name: "skillTags"; type: { vec: "string" } },
          { name: "issuedAt"; type: "i64" },
          { name: "isValid"; type: "bool" },
          { name: "certId"; type: "u32" },
          { name: "bump"; type: "u8" }
        ];
      };
    },
    {
      name: "skillVerification";
      type: {
        kind: "struct";
        fields: [
          { name: "identity"; type: "publicKey" },
          { name: "verifier"; type: "publicKey" },
          { name: "skillName"; type: "string" },
          { name: "level"; type: { defined: "SkillLevel" } },
          { name: "verifiedAt"; type: "i64" },
          { name: "bump"; type: "u8" }
        ];
      };
    },
    {
      name: "jobPosting";
      type: {
        kind: "struct";
        fields: [
          { name: "employer"; type: "publicKey" },
          { name: "title"; type: "string" },
          { name: "description"; type: "string" },
          { name: "company"; type: "string" },
          { name: "requiredSkills"; type: { vec: "string" } },
          { name: "isActive"; type: "bool" },
          { name: "applicationsCount"; type: "u32" },
          { name: "createdAt"; type: "i64" },
          { name: "jobId"; type: "u64" },
          { name: "bump"; type: "u8" }
        ];
      };
    },
    {
      name: "applicationRecord";
      type: {
        kind: "struct";
        fields: [
          { name: "job"; type: "publicKey" },
          { name: "applicantIdentity"; type: "publicKey" },
          { name: "applicant"; type: "publicKey" },
          { name: "appliedAt"; type: "i64" },
          { name: "bump"; type: "u8" }
        ];
      };
    }
  ];
  types: [
    {
      name: "SkillLevel";
      type: {
        kind: "enum";
        variants: [
          { name: "Beginner" },
          { name: "Intermediate" },
          { name: "Advanced" },
          { name: "Expert" }
        ];
      };
    }
  ];
  errors: [
    { code: 6000; name: "NameTooLong"; msg: "Name exceeds maximum length of 64 characters" },
    { code: 6001; name: "TitleTooLong"; msg: "Title exceeds maximum length of 64 characters" },
    { code: 6002; name: "BioTooLong"; msg: "Bio exceeds maximum length of 256 characters" },
    { code: 6003; name: "UriTooLong"; msg: "URI exceeds maximum length of 200 characters" },
    { code: 6004; name: "DescriptionTooLong"; msg: "Description exceeds maximum length of 256 characters" },
    { code: 6005; name: "JobDescriptionTooLong"; msg: "Job description exceeds maximum length of 512 characters" },
    { code: 6006; name: "CompanyTooLong"; msg: "Company name exceeds maximum length of 64 characters" },
    { code: 6007; name: "TooManySkillTags"; msg: "Too many skill tags (maximum 5)" },
    { code: 6008; name: "SkillTagTooLong"; msg: "Skill tag exceeds maximum length of 32 characters" },
    { code: 6009; name: "SkillNameTooLong"; msg: "Skill name exceeds maximum length of 32 characters" },
    { code: 6010; name: "InvalidSkillLevel"; msg: "Invalid skill level (must be 0-3)" },
    { code: 6011; name: "CertificationAlreadyRevoked"; msg: "Certification has already been revoked" },
    { code: 6012; name: "JobNotActive"; msg: "Job posting is not active" }
  ];
};

export const IDL: Jobbi = {
  version: "0.1.0",
  name: "jobbi",
  instructions: [
    {
      name: "createIdentity",
      accounts: [
        { name: "identity", isMut: true, isSigner: false },
        { name: "authority", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [
        { name: "name", type: "string" },
        { name: "title", type: "string" },
        { name: "bio", type: "string" },
        { name: "avatarUri", type: "string" },
      ],
    },
    {
      name: "updateIdentity",
      accounts: [
        { name: "identity", isMut: true, isSigner: false },
        { name: "authority", isMut: false, isSigner: true },
      ],
      args: [
        { name: "name", type: { option: "string" } },
        { name: "title", type: { option: "string" } },
        { name: "bio", type: { option: "string" } },
        { name: "avatarUri", type: { option: "string" } },
      ],
    },
    {
      name: "issueCertification",
      accounts: [
        { name: "certification", isMut: true, isSigner: false },
        { name: "recipientIdentity", isMut: true, isSigner: false },
        { name: "recipient", isMut: false, isSigner: false },
        { name: "issuer", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [
        { name: "title", type: "string" },
        { name: "description", type: "string" },
        { name: "metadataUri", type: "string" },
        { name: "skillTags", type: { vec: "string" } },
      ],
    },
    {
      name: "revokeCertification",
      accounts: [
        { name: "certification", isMut: true, isSigner: false },
        { name: "issuer", isMut: false, isSigner: true },
      ],
      args: [],
    },
    {
      name: "verifySkill",
      accounts: [
        { name: "skillVerification", isMut: true, isSigner: false },
        { name: "identity", isMut: true, isSigner: false },
        { name: "identityOwner", isMut: false, isSigner: false },
        { name: "verifier", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [
        { name: "skillName", type: "string" },
        { name: "level", type: "u8" },
      ],
    },
    {
      name: "createJobPosting",
      accounts: [
        { name: "jobPosting", isMut: true, isSigner: false },
        { name: "employer", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [
        { name: "title", type: "string" },
        { name: "description", type: "string" },
        { name: "company", type: "string" },
        { name: "requiredSkills", type: { vec: "string" } },
        { name: "jobId", type: "u64" },
      ],
    },
    {
      name: "applyToJob",
      accounts: [
        { name: "application", isMut: true, isSigner: false },
        { name: "jobPosting", isMut: true, isSigner: false },
        { name: "applicantIdentity", isMut: false, isSigner: false },
        { name: "applicant", isMut: true, isSigner: true },
        { name: "systemProgram", isMut: false, isSigner: false },
      ],
      args: [],
    },
    {
      name: "closeJobPosting",
      accounts: [
        { name: "jobPosting", isMut: true, isSigner: false },
        { name: "employer", isMut: false, isSigner: true },
      ],
      args: [],
    },
  ],
  accounts: [
    {
      name: "professionalIdentity",
      type: {
        kind: "struct",
        fields: [
          { name: "authority", type: "publicKey" },
          { name: "name", type: "string" },
          { name: "title", type: "string" },
          { name: "bio", type: "string" },
          { name: "avatarUri", type: "string" },
          { name: "credentialsCount", type: "u32" },
          { name: "skillsCount", type: "u32" },
          { name: "createdAt", type: "i64" },
          { name: "updatedAt", type: "i64" },
          { name: "bump", type: "u8" },
        ],
      },
    },
    {
      name: "certification",
      type: {
        kind: "struct",
        fields: [
          { name: "issuer", type: "publicKey" },
          { name: "recipient", type: "publicKey" },
          { name: "identity", type: "publicKey" },
          { name: "title", type: "string" },
          { name: "description", type: "string" },
          { name: "metadataUri", type: "string" },
          { name: "skillTags", type: { vec: "string" } },
          { name: "issuedAt", type: "i64" },
          { name: "isValid", type: "bool" },
          { name: "certId", type: "u32" },
          { name: "bump", type: "u8" },
        ],
      },
    },
    {
      name: "skillVerification",
      type: {
        kind: "struct",
        fields: [
          { name: "identity", type: "publicKey" },
          { name: "verifier", type: "publicKey" },
          { name: "skillName", type: "string" },
          { name: "level", type: { defined: "SkillLevel" } },
          { name: "verifiedAt", type: "i64" },
          { name: "bump", type: "u8" },
        ],
      },
    },
    {
      name: "jobPosting",
      type: {
        kind: "struct",
        fields: [
          { name: "employer", type: "publicKey" },
          { name: "title", type: "string" },
          { name: "description", type: "string" },
          { name: "company", type: "string" },
          { name: "requiredSkills", type: { vec: "string" } },
          { name: "isActive", type: "bool" },
          { name: "applicationsCount", type: "u32" },
          { name: "createdAt", type: "i64" },
          { name: "jobId", type: "u64" },
          { name: "bump", type: "u8" },
        ],
      },
    },
    {
      name: "applicationRecord",
      type: {
        kind: "struct",
        fields: [
          { name: "job", type: "publicKey" },
          { name: "applicantIdentity", type: "publicKey" },
          { name: "applicant", type: "publicKey" },
          { name: "appliedAt", type: "i64" },
          { name: "bump", type: "u8" },
        ],
      },
    },
  ],
  types: [
    {
      name: "SkillLevel",
      type: {
        kind: "enum",
        variants: [
          { name: "Beginner" },
          { name: "Intermediate" },
          { name: "Advanced" },
          { name: "Expert" },
        ],
      },
    },
  ],
  errors: [
    { code: 6000, name: "NameTooLong", msg: "Name exceeds maximum length of 64 characters" },
    { code: 6001, name: "TitleTooLong", msg: "Title exceeds maximum length of 64 characters" },
    { code: 6002, name: "BioTooLong", msg: "Bio exceeds maximum length of 256 characters" },
    { code: 6003, name: "UriTooLong", msg: "URI exceeds maximum length of 200 characters" },
    { code: 6004, name: "DescriptionTooLong", msg: "Description exceeds maximum length of 256 characters" },
    { code: 6005, name: "JobDescriptionTooLong", msg: "Job description exceeds maximum length of 512 characters" },
    { code: 6006, name: "CompanyTooLong", msg: "Company name exceeds maximum length of 64 characters" },
    { code: 6007, name: "TooManySkillTags", msg: "Too many skill tags (maximum 5)" },
    { code: 6008, name: "SkillTagTooLong", msg: "Skill tag exceeds maximum length of 32 characters" },
    { code: 6009, name: "SkillNameTooLong", msg: "Skill name exceeds maximum length of 32 characters" },
    { code: 6010, name: "InvalidSkillLevel", msg: "Invalid skill level (must be 0-3)" },
    { code: 6011, name: "CertificationAlreadyRevoked", msg: "Certification has already been revoked" },
    { code: 6012, name: "JobNotActive", msg: "Job posting is not active" },
  ],
};
