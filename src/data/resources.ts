/**
 * Content for the Resources tab.
 *
 * Every fact and video here was checked on its official source on the
 * date in `checkedOn`. Re-check facts whenever a new Visa Bulletin or
 * processing-time report comes out (monthly), and replace anything that
 * is out of date. Later this can move to the back end so Flint staff can
 * edit it without an app update.
 */
export const RESOURCES_CHECKED_ON = 'December 8, 2026';

export type ImmigrationFact = {
  stat: string; // big number or label, e.g. "10,000"
  headline: string;
  detail: string;
  sourceName: string;
  sourceUrl: string;
  asOf: string;
};

export type LearningItem = {
  topic: string;
  type: 'video' | 'article';
  title: string;
  source: string;
  url: string;
  youtubeId?: string | null;
  durationText?: string | null;
  why: string;
};

export const IMMIGRATION_FACTS: ImmigrationFact[] = [
  {
    stat: 'Step 1',
    headline: 'Your employer has to get Labor Department approval first.',
    detail:
      'In most cases, a U.S. employer must get a labor certification (PERM) from the Department of Labor before it can file your green card petition. It is done for one specific job: yours.',
    sourceName: 'U.S. Department of Labor, Permanent Labor Certification (PERM)',
    sourceUrl: 'https://flag.dol.gov/programs/perm',
    asOf: 'December 2026',
  },
  {
    stat: '300 days',
    headline: 'Labor certification reviews take about 300 days on average.',
    detail:
      'That is the average for recent decisions. Your place in this line is real progress, and it is tied to your sponsored job.',
    sourceName: 'U.S. Department of Labor, Processing Times',
    sourceUrl: 'https://flag.dol.gov/processingtimes',
    asOf: 'October 2026',
  },
  {
    stat: 'Aug 2026',
    headline: 'Wage determinations are being worked on from August 2026.',
    detail:
      'The prevailing wage determination (PWD) sets the pay for your job and comes before PERM. As of November 30, 2026, the Labor Department was working on requests filed in August 2026.',
    sourceName: 'U.S. Department of Labor, Processing Times',
    sourceUrl: 'https://flag.dol.gov/processingtimes',
    asOf: 'November 2026',
  },
  {
    stat: '9,479',
    headline: 'Immigration courts granted 9,479 asylum cases in fiscal 2026.',
    detail:
      'Out of 372,031 asylum decisions, about 2.5% were grants (about 6.6% counting only grants and denials). A sponsored job gives you a separate, employer-backed path.',
    sourceName: 'U.S. Department of Justice, EOIR Asylum Decisions',
    sourceUrl: 'https://www.justice.gov/eoir/media/1344851/dl?inline',
    asOf: 'Fiscal year 2026',
  },
];

export const LEARNING_ITEMS: LearningItem[] = [
  {
    topic: "Hoyer lift transfers",
    type: "video",
    title: "Transfer from Bed to Chair with a Mechanical Lift",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=sqkE7MNndyE",
    youtubeId: "sqkE7MNndyE",
    durationText: "6:36",
    why: "Step-by-step demonstration of moving a resident from bed to chair safely with a mechanical (Hoyer) lift and sling.",
  },
  {
    topic: "Hoyer lift transfers",
    type: "video",
    title: "Clinical Education : Hoyer Lift Transfer Training video",
    source: "Springfield Clinic",
    url: "https://www.youtube.com/watch?v=Zlwkx2e-mtI",
    youtubeId: "Zlwkx2e-mtI",
    durationText: "2:46",
    why: "Short hospital training on setting up the sling and operating a Hoyer lift for a safe transfer.",
  },
  {
    topic: "Infection control: hand hygiene",
    type: "video",
    title: "Episode 21: Do We Really Have to Talk About Hand Hygiene? Again? Yes!",
    source: "Centers for Disease Control and Prevention (CDC)",
    url: "https://www.youtube.com/watch?v=n1oqVM-N3j8",
    youtubeId: "n1oqVM-N3j8",
    durationText: "5:35",
    why: "CDC Project Firstline explains why and when hand hygiene stops germs from spreading in healthcare.",
  },
  {
    topic: "Infection control: hand hygiene",
    type: "video",
    title: "Hand Hygiene With Soap and Water",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=w29Ad7Cmsxo",
    youtubeId: "w29Ad7Cmsxo",
    durationText: "2:01",
    why: "Demonstrates the correct soap-and-water handwashing technique, the same skill tested on the CNA exam.",
  },
  {
    topic: "Infection control: PPE",
    type: "video",
    title: "Episode 9: What is Personal Protective Equipment (PPE)?",
    source: "Centers for Disease Control and Prevention (CDC)",
    url: "https://www.youtube.com/watch?v=e-t2yZsEo70",
    youtubeId: "e-t2yZsEo70",
    durationText: "4:07",
    why: "CDC Project Firstline explains what PPE is, how it protects you, and why the order of putting it on and off matters.",
  },
  {
    topic: "Infection control: PPE",
    type: "video",
    title: "PPE Training Video: Donning and Doffing PPE Nursing Skill",
    source: "RegisteredNurseRN",
    url: "https://www.youtube.com/watch?v=iwvnA_b9Q8Y",
    youtubeId: "iwvnA_b9Q8Y",
    durationText: "6:53",
    why: "Shows the correct order to put on and take off gown, mask, eye protection and gloves without contaminating yourself.",
  },
  {
    topic: "Working with difficult coworkers",
    type: "video",
    title: "TeamSTEPPS: DESCScript (Long-Term Care)",
    source: "AHRQ Patient Safety",
    url: "https://www.youtube.com/watch?v=BuZCEFJEMFg",
    youtubeId: "BuZCEFJEMFg",
    durationText: "1:04",
    why: "Federal AHRQ TeamSTEPPS example set in long-term care showing the DESC script to calmly resolve a conflict with a coworker.",
  },
  {
    topic: "Working with difficult coworkers",
    type: "video",
    title: "DESC Conflict Resolution Technique from AHRQ TeamSTEPPS",
    source: "CU Anschutz",
    url: "https://www.youtube.com/watch?v=nQWthJrta5A",
    youtubeId: "nQWthJrta5A",
    durationText: "2:55",
    why: "Explains the DESC method (Describe, Express, Suggest, Consequences) for handling conflict respectfully at work.",
  },
  {
    topic: "Working with difficult coworkers",
    type: "video",
    title: "TeamSTEPPS: Applying CUS and Teach Back in Inpatient Setting",
    source: "AHRQ Patient Safety",
    url: "https://www.youtube.com/watch?v=M-w9wFEuPFc",
    youtubeId: "M-w9wFEuPFc",
    durationText: "5:07",
    why: "AHRQ TeamSTEPPS scenario showing how to speak up about a safety concern using CUS words (Concerned, Uncomfortable, Safety issue).",
  },
  {
    topic: "Taking vital signs",
    type: "video",
    title: "Nursing Skills Demonstrations: Assessing Blood Pressure",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=VvLtwcpa7GA",
    youtubeId: "VvLtwcpa7GA",
    durationText: "4:10",
    why: "Demonstrates measuring a manual blood pressure with a cuff and stethoscope.",
  },
  {
    topic: "Taking vital signs",
    type: "video",
    title: "Obtaining Temperature, Pulse, and Respirations",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=_NRc4zEYrNI",
    youtubeId: "_NRc4zEYrNI",
    durationText: "2:21",
    why: "Shows how a nursing assistant measures temperature, pulse and respirations.",
  },
  {
    topic: "When to tell the nurse",
    type: "video",
    title: "TeamSTEPPS: SBAR (Long-Term Care)",
    source: "AHRQ Patient Safety",
    url: "https://www.youtube.com/watch?v=zDOARcgH_Ew",
    youtubeId: "zDOARcgH_Ew",
    durationText: "1:11",
    why: "AHRQ TeamSTEPPS long-term care example of using SBAR to report a resident's change in condition clearly to the nurse.",
  },
  {
    topic: "When to tell the nurse",
    type: "video",
    title: "Documenting and Reporting for Nursing Assistants",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=Snf7NTi81Bo",
    youtubeId: "Snf7NTi81Bo",
    durationText: "1:27",
    why: "Explains what nursing assistants must document and what to report to the nurse right away.",
  },
  {
    topic: "Chain of command and your role",
    type: "video",
    title: "Scope of Practice and Responsibilities for Nursing Assistants",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=weo23MLXA98",
    youtubeId: "weo23MLXA98",
    durationText: "1:33",
    why: "Explains what tasks are and are not within a nursing assistant's scope of practice.",
  },
  {
    topic: "Chain of command and your role",
    type: "video",
    title: "Chain of Command: A Safety Net for Our Patients",
    source: "Wellstar MCG Health Medical Center",
    url: "https://www.youtube.com/watch?v=b5i_uEs019s",
    youtubeId: "b5i_uEs019s",
    durationText: "3:55",
    why: "Hospital training on using the chain of command to escalate a patient-safety concern when it is not resolved.",
  },
  {
    topic: "Preventing falls",
    type: "video",
    title: "STAND STEADI: Fall Prevention in Inpatient Settings",
    source: "Centers for Disease Control and Prevention (CDC)",
    url: "https://www.youtube.com/watch?v=flS0K8Kb1oY",
    youtubeId: "flS0K8Kb1oY",
    durationText: "2:07",
    why: "CDC STEADI video on how the whole care team prevents falls for patients in inpatient settings.",
  },
  {
    topic: "Repositioning and skin care",
    type: "video",
    title: "Safe Client Positioning for Nursing Assistants",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=5OOBbMUfAxg",
    youtubeId: "5OOBbMUfAxg",
    durationText: "1:12",
    why: "Shows safe positioning of residents in bed to protect skin and prevent pressure injuries.",
  },
  {
    topic: "Abuse and neglect: what to report",
    type: "video",
    title: "Recognizing Abuse, Neglect, and Mandatory Reporting for Nursing Assistants",
    source: "WisTech Open | Open RN",
    url: "https://www.youtube.com/watch?v=yASNxSGIkyM",
    youtubeId: "yASNxSGIkyM",
    durationText: "1:32",
    why: "Explains the signs of abuse and neglect and a nursing assistant's duty as a mandatory reporter.",
  },
  {
    topic: "Resident rights",
    type: "video",
    title: "Residents' Rights: Your Life, Your Care, Your Choices",
    source: "National Ombudsman Resource Center (NORC)",
    url: "https://www.youtube.com/watch?v=34Z0LYhLtIs",
    youtubeId: "34Z0LYhLtIs",
    durationText: "12:32",
    why: "National Ombudsman Resource Center explains nursing home residents' rights to choice, dignity and respect in daily care.",
  },
  {
    topic: "Professional boundaries",
    type: "video",
    title: "Professional Boundaries in Nursing- Full Version",
    source: "NCSBN",
    url: "https://www.youtube.com/watch?v=LirG9tc88Ms",
    youtubeId: "LirG9tc88Ms",
    durationText: "9:13",
    why: "NCSBN explains professional boundaries with patients and how to avoid boundary violations.",
  },
  {
    topic: "Dementia care",
    type: "video",
    title: "Caregiver Training: Agitation and Anxiety | UCLA Alzheimer's and Dementia Care Program",
    source: "UCLA Health",
    url: "https://www.youtube.com/watch?v=hahvUXwTXE4",
    youtubeId: "hahvUXwTXE4",
    durationText: "5:46",
    why: "UCLA Health shows practical ways to calm and communicate with a person with dementia who is agitated or anxious.",
  },
];
