import coverContinuousCare from '../assets/works/continuous-care.png'
import coverAppNavigation from '../assets/works/app-navigation.png'
import coverDesignSystem from '../assets/works/design-system.png'
import coverUnderusedFeature from '../assets/works/underused-feature.png'
import coverUnfamiliar from '../assets/works/unfamiliar.png'

export interface Work {
  id: number
  clientName: string
  releasedYear: number
  title: string
  cover: string
  /* Case-study copy. The *Text fields support light formatting — see components/rich-text.tsx */
  role: string
  timeline: string
  scope: string
  backgroundSubtitle: string
  backgroundText: string
  problemSubtitle: string
  problemText: string
  goalSubtitle: string
  goalText: string
  solutionSubtitle: string
  solutionText: string
  impactSubtitle: string
  impactText: string
  takeawaySubtitle: string
}

export const works: Work[] = [
  {
    id: 1,
    clientName: 'Raffles Medical',
    releasedYear: 2026,
    title: 'Unified Fragmented Platform for Continuous Care Delivery',
    cover: coverContinuousCare,
    role: 'Lead Product Designer',
    timeline: '12 Weeks',
    scope: 'Product Discovery, Concept Validation',
    backgroundSubtitle: 'Shifting from episodic treatment to preventive care',
    backgroundText:
      'Raffles Medical Group is moving towards prevention-first healthcare through its Healthy & Longevity Clinic. To support this transition, Care aims to evolve Raffles Connect into an integrated platform that enables proactive, personalised, and continuous health management.',
    problemSubtitle: 'Fragmented systems disrupt care continuity',
    problemText: `Our field observations and stakeholder interviews revealed two critical challenges:

**Healthcare Providers**
- **Fragmented workflows:** Switching between disconnected systems creates repetitive administrative work.
- **Disconnected records:** Scattered clinical information makes it difficult to track patient histories and health trends.

**Patients**
- **Limited health visibility:** Isolated medical records prevent patients from understanding their overall health.
- **Lack of actionable insights:** Complex health information makes it difficult to take meaningful preventive action.`,
    goalSubtitle: 'Connecting people, processes, and health data',
    goalText: `Build a unified healthcare ecosystem that enables continuous care through three key objectives:

1. **Streamline Clinic Operations**
   Reduce administrative effort and improve coordination through real-time visibility into patient journeys.
2. **Improve Clinical Decision-Making**
   Provide practitioners with consolidated patient histories and longitudinal health insights.
3. **Empower Patient Engagement**
   Translate complex health data into meaningful insights and actionable preventive guidance.`,
    solutionSubtitle: 'Building a connected healthcare experience',
    solutionText: `1. **Identifying High-Impact Opportunities**
   Mapped the clinic's service blueprint to uncover workflow gaps and prioritise opportunities across clinic operations, healthcare practitioners, and patients.
2. **Establishing a Unified Data Foundation**
   Initiated an integrated data structure connecting administrative records, clinical information, and longitudinal health histories to support continuity across care journeys.
3. **Accelerating Validation with AI**
   Leveraged generative AI to transform user stories and data models into interactive prototypes, enabling stakeholder feedback and iteration in hours rather than weeks.
4. **Designing Three Connected Experiences**
   - **Clinic Orchestration:** Centralised patient flow, appointment coordination, and operational visibility.
   - **Practitioner Dashboard:** Unified patient histories, clinical insights, and longitudinal health trends.
   - **Patient App:** Clear health insights, progress tracking, and personalised preventive guidance.`,
    impactSubtitle: 'Validating a foundation for continuous care',
    impactText: `Within 12 weeks, we translated a complex healthcare strategy into a unified product direction, supported by interactive prototypes and positive stakeholder feedback.

> **"So far, this is a significantly better solution compared to what other providers offer."**
> Dr Samuel — Clinician

> **"When can we start using it? Can we launch next month?"**
> Jennifer — Assistant Operations Manager

> **"Finally I can easily track my progress over time instead of trying to decipher multiple reports."**
> Rachel — Raffles Connect User`,
    takeawaySubtitle: '',
  },
  {
    id: 2,
    clientName: 'Raffles Connect',
    releasedYear: 2025,
    title: 'Redesigned App for Better Navigation and Conversion',
    cover: coverAppNavigation,
    role: 'Lead Product Designer',
    timeline: '6 months (Design & Development)',
    scope: 'Information Architecture, Visual Identity, Product Optimisation',
    backgroundSubtitle: 'Scaling services without scaling complexity',
    backgroundText:
      'Raffles Connect evolved from a teleconsultation app into a comprehensive health and wellness platform. However, its information architecture struggled to keep pace with the growing number of services, resulting in increasingly complex navigation and information overload.',
    problemSubtitle: 'Information overload obscured essential tasks',
    problemText: `User research and behavioural analytics revealed two critical usability problems.

- **Low-Value Content Competed with Essential Services**
  Promotional banners, health content, and secondary features crowded the home screen, despite core service categories accounting for 67% of all home screen interactions.
- **Important Features Were Buried in Navigation**
  79% of users entering the Records tab were looking for medical records, yet accessing them required additional navigation through less relevant content.`,
    goalSubtitle: 'Prioritise what matters, simplify what doesn’t',
    goalText: `Transform Raffles Connect into a task-focused experience that helps users find and access essential healthcare services through three objectives:

1. **Improve Discoverability**
   Prioritise frequently used services and high-value tasks based on user behaviour.
2. **Simplify Navigation**
   Reduce unnecessary steps and organise information around user intent.
3. **Reduce Cognitive Load**
   Establish a clearer content hierarchy and minimise distractions from secondary features.`,
    solutionSubtitle: 'Redesigning around user priorities',
    solutionText: `1. **Restructuring Information Architecture**
   Analysed heatmaps and engagement data to identify primary user goals, reorganise navigation, and prioritise high-value services over low-engagement content.
2. **Refreshing the Visual Language**
   Introduced a bolder colour palette, approachable illustrations, and warmer imagery to strengthen brand identity while improving visual hierarchy and clarity.
3. **Validating Through Usability Testing**
   Tested the initial design to uncover usability issues. Participants struggled to discover the "View all services" action and understand the consultation method toggle, highlighting areas requiring further refinement.

### Key Design Trade-offs
- **Marketing Visibility vs. User Focus**
  Deprioritised promotional banners while introducing a subtle welcome banner to retain campaign visibility without distracting from core tasks.
- **New Experience vs. User Familiarity**
  Introduced a guided tutorial to help existing users adapt to the redesigned navigation while maintaining familiarity with essential workflows.`,
    impactSubtitle: 'Increasing the share of first-ever actions on core services',
    impactText: `Comparing six months before and after the redesign, the share of first-ever actions attributed to three essential healthcare services increased.

| First-ever action | Before | After | Change |
| --- | --- | --- | --- |
| Medical Records | 9% (2,472) | 18% (2,662) | **+9 pp** |
| GP Teleconsultation | 14% (3,888) | 24% (3,528) | **+10 pp** |
| GP eQueue | 6% (1,693) | 12% (1,686) | **+6 pp** |

Data: Six months before vs. six months after redesign. Changes are in percentage points (pp).

The results indicate a greater concentration of first-ever actions on core healthcare services, although absolute action counts did not increase across all three services.
`,
    takeawaySubtitle: 'Improving user experience isn’t always about adding features. By reducing distractions, prioritising user needs, and simplifying navigation, we created a more focused healthcare experience that better supports essential tasks.',
  },
  {
    id: 3,
    clientName: 'Raffles Connect',
    releasedYear: 2024,
    title: 'Rebuilding Design System for Accessibility & Consistency',
    cover: coverDesignSystem,
    role: 'Lead Product Designer',
    timeline: '~12 months',
    scope: 'Design System, Accessibility',
    backgroundSubtitle: 'A design system that struggled to scale',
    backgroundText: `As Raffles Connect expanded, its design system failed to keep pace. Inconsistent colours, typography, and component usage created fragmented experiences across the product, while unclear guidelines slowed design and development.

Instead of accelerating delivery, the system had become a source of inconsistency and rework.`,
    problemSubtitle: 'Lack of clarity undermined consistency and efficiency',
    problemText: `A design audit and user feedback revealed three fundamental issues.

- **Ambiguous Design Decisions**
  Tokens defined visual properties without explaining their intended usage, leaving designers to interpret patterns independently.
- **Inconsistent Accessibility**
  The absence of WCAG standards and accessible colour guidance led to readability and contrast issues across the product.
- **Unclear Component Guidelines**
  Incomplete documentation caused inconsistent component usage, duplicated patterns, and unnecessary design-development rework.`,
    goalSubtitle: 'Build a consistent, scalable, and accessible design foundation',
    goalText: `Transform the fragmented design system into a reliable source of truth that improves product quality and delivery efficiency through three objectives:

1. **Establish Consistency**
   Standardise design decisions and component usage across the product.
2. **Enable Scalability**
   Create a structured, maintainable system that supports product growth and cross-platform development.
3. **Embed Accessibility**
   Integrate WCAG standards into design tokens, components, and guidelines.`,
    solutionSubtitle: 'Rebuilding the system from foundations to implementation',
    solutionText: `1. **Introducing Semantic Design Tokens**
   Restructured foundational tokens into semantic and component layers, embedding meaning into token names to reduce ambiguity and standardise design decisions.
2. **Integrating WCAG Accessibility Standards**
   Validated core components against WCAG AA contrast requirements, refined colour combinations, and established accessible colour guidelines.
3. **Establishing a Shared Source of Truth**
   Created component guidelines, JSON-based design tokens, and an interactive Storybook library to align design decisions with development implementation.
4. **Implementing a Phased Migration**
   Prioritised accessibility fixes and frequently used components, gradually replacing legacy patterns to minimise disruption and manage development and QA effort.

### Key Design Trade-off
- **System Modernisation vs. Delivery Continuity**
  Instead of a resource-intensive full migration, we adopted a phased rollout to improve accessibility and consistency while keeping the live product operational.`,
    impactSubtitle: 'Improving design consistency and delivery efficiency',
    impactText: `Nine months after the initial audit, the rebuilt design system improved how teams designed, developed, and maintained Raffles Connect.

- **~50% Faster Design Handoff**
  Clearer documentation and shared design tokens reduced clarification and rework between design and development, cutting handoff time by nearly half.
- **More Consistent Product Experience**
  Semantic tokens and standardised components reduced subjective interpretation and encouraged consistent design decisions across platforms.
- **Stronger Accessibility Foundation**
  WCAG AA colour standards and reusable guidelines made accessibility an integral part of the design process.`,
    takeawaySubtitle:
      'A design system is more than a component library. By establishing clear design decisions, shared standards, and scalable foundations, we created a system that improves team efficiency and supports long-term product growth.',
  },
  {
    id: 4,
    clientName: 'Alodokter',
    releasedYear: 2021,
    title: 'Improving Feature Adoption and Retention Through UX',
    cover: coverUnderusedFeature,
    role: 'Lead UX Designer, Design Sprint Facilitator',
    timeline: '4 weeks',
    scope: 'Design Sprint, UX Strategy & Advisory',
    backgroundSubtitle: 'A valuable healthcare service with low adoption',
    backgroundText: `Alodokter, one of Indonesia's leading healthtech platforms, offers 24/7 Chat with Private Doctor as part of its premium membership.

Despite having over one million premium members, the feature remained significantly underused, revealing a gap between its potential value and how users discovered and understood it.`,
    problemSubtitle: 'Poor discoverability and unclear value limited adoption',
    problemText: `User research and behavioural data revealed three critical challenges.

- **Low Feature Awareness**
  Only 16% of premium members had ever used the service, indicating poor visibility and discoverability.
- **Unclear Value Proposition**
  Users struggled to understand the benefits of having a private doctor and how the service worked.
- **Confusing User Experience**
  Difficulty locating assigned doctors and unclear workflows contributed to low engagement, with only 7% of members becoming repeat users.`,
    goalSubtitle: 'Increase feature adoption and long-term engagement',
    goalText: `Make Chat with Private Doctor more visible, understandable, and accessible to premium members through three objectives:

1. **Improve Discoverability**
   Make the service prominent and easily accessible from the membership experience.
2. **Communicate Value Clearly**
   Help members understand the service benefits and what to expect before starting a consultation.
3. **Simplify First-Time Use**
   Reduce uncertainty by clearly introducing assigned doctors and guiding users through their first interaction.`,
    solutionSubtitle: 'Turning an overlooked feature into a clear membership benefit',
    solutionText: `1. **Facilitating a Cross-Functional Design Sprint**
   Led a five-day design sprint with product managers, engineers, and stakeholders to identify adoption barriers, align priorities, and develop actionable improvements.
2. **Increasing Feature Visibility**
   Redesigned the premium membership landing page to prominently showcase Chat with Private Doctor and provide a clearer entry point.
3. **Highlighting Assigned Doctors**
   Introduced greater visibility of each member's assigned doctor to establish familiarity and make the consultation experience more approachable.
4. **Guiding First-Time Users**
   Designed an onboarding experience explaining the service benefits, consultation process, and what members could expect before starting a chat.`,
    impactSubtitle: 'Increasing adoption and retention within five months',
    impactText: `Following the redesign, the service recorded improvements in user engagement and retention.

- **+10% New Feature Users**
  Increase in new users accessing Chat with Private Doctor, indicating improved feature adoption.
- **+5% User Retention**
  Increase in overall user retention, suggesting stronger ongoing engagement following the redesign.`,
    takeawaySubtitle:
      'Even valuable features can remain underused when their benefits are unclear or difficult to discover. By improving visibility, communicating value, and simplifying onboarding, we helped more members recognise and use a service already included in their membership.',
  },
  {
    id: 5,
    clientName: 'Sofi',
    releasedYear: 2018,
    title: 'Accessible Financial App for First-Time Digital Users',
    cover: coverUnfamiliar,
    role: 'Lead Product Designer',
    timeline: '12 months',
    scope: 'Accessibility, UX/UI Design, Customer Experience',
    backgroundSubtitle: 'Bringing financial access to underserved workers',
    backgroundText: `Launched in 2018, Sofi was an early Earned Wage Access (EWA) app in Indonesia, enabling workers to access part of their earned salary before payday.

Designed for factory workers, cleaners, and delivery riders, the app needed to serve users who were often unfamiliar with mobile financial services and faced significant barriers to digital adoption.`,
    problemSubtitle: 'Digital barriers limited financial accessibility',
    problemText: `User observations revealed three fundamental challenges affecting adoption and usability.

1. **Limited Digital & Financial Literacy**
   Unfamiliar navigation patterns, financial terminology, and PIN setup made essential tasks difficult to complete.
2. **Low-End Device Constraints**
   Many users relied on smartphones costing under US$50, with small screens, limited memory, and unreliable connectivity.
3. **Low Confidence & Trust**
   Fear of making mistakes and unfamiliarity with digital transactions discouraged users from completing withdrawals.`,
    goalSubtitle: 'Make financial services simple, accessible, and trustworthy',
    goalText: `Create an inclusive financial experience that empowers first-time digital users to confidently access their earned wages through three objectives:

1. **Simplify Essential Tasks**
   Reduce cognitive load through intuitive navigation, familiar interactions, and clear financial information.
2. **Improve Accessibility**
   Optimise usability and performance for low-cost smartphones and users with limited digital experience.
3. **Build User Confidence**
   Reduce uncertainty and provide guidance throughout onboarding and financial transactions.`,
    solutionSubtitle: 'Designing for accessibility beyond the screen',
    solutionText: `1. **Optimising for Low-End Devices**
   Designed and tested layouts on 4-inch screens, using legible typography, larger touch targets, and simplified interfaces to accommodate hardware limitations.
2. **Simplifying Feature Discovery**
   Prioritised essential functions and progressively introduced secondary features, reducing complexity for first-time users.
3. **Introducing Familiar Interactions**
   Redesigned the withdrawal experience using ATM-inspired interactions, including a digital card and familiar cash-out flow, to make transactions easier to understand.
4. **Extending Accessibility Beyond Digital**
   Supported onboarding roadshows with guided installation, hands-on transaction assistance, portable Wi-Fi, and alternative app installation methods to overcome connectivity and device barriers.`,
    impactSubtitle: 'Enabling digital adoption and first-time withdrawals',
    impactText: `Field onboarding roadshows demonstrated encouraging early adoption among users unfamiliar with digital financial services.

> **80% — Onboarding Completion Rate**
> Successfully completed the onboarding process during field roadshows, indicating that users could navigate the experience with guided support.

> **38% — First Withdrawal Within 7 Days**
> Of onboarded users, 38% completed their first withdrawal within seven days, demonstrating early adoption of the service.`,
    takeawaySubtitle:
      "Inclusive design goes beyond simplifying interfaces. By understanding users' limitations, building on familiar experiences, and addressing barriers beyond the screen, we made digital financial services more approachable for underserved workers.",
  },
]

export function getWorkById(id: number): Work | undefined {
  return works.find((work) => work.id === id)
}
