import type { LegalDocuments } from '../types'

// Draft text. Have it reviewed by a lawyer before launch, and replace every
// [bracketed] placeholder with the operator's real details.
export const en: LegalDocuments = {
  terms: {
    title: 'Terms of Service',
    updated: '2026-11-28',
    summary: [
      'You must be at least 16 to use Choco.',
      'You own what you post. You let us host and show it so Choco can work.',
      'Be respectful: no illegal content, harassment, hate, spam or impersonation.',
      'If we remove your content or restrict your account, we tell you why and how to appeal.',
      'You can delete your account at any time.',
    ],
    sections: [
      {
        id: 'agreement',
        heading: '1. About these terms',
        body: [
          'These terms are an agreement between you and [operator name] ("we", "us"), which runs Choco. By creating an account or using Choco, you agree to them and to our Privacy Policy.',
          'If you do not agree, do not use Choco.',
        ],
      },
      {
        id: 'account',
        heading: '2. Your account',
        body: [
          'To use Choco you must:',
          [
            'be at least 16 years old, or older if the law where you live requires it;',
            'give accurate information and keep it up to date;',
            'use one account for yourself, not share it, and not create accounts for others without permission;',
            'keep your sign-in details secure and tell us if you think your account was compromised.',
          ],
          'You are responsible for what happens on your account.',
        ],
      },
      {
        id: 'content',
        heading: '3. Your content',
        body: [
          'Your content means everything you post or send on Choco: posts, comments, reactions, messages, your profile and the files you upload.',
          'You keep ownership of your content. You give us a worldwide, non-exclusive, royalty-free license to host, store, copy, display and distribute it, only to run, improve and protect Choco.',
          'This license ends when you delete the content or your account, except where others have already shared it, where we must keep it by law, or for copies in backups that are deleted on a normal schedule.',
          'Only post content you have the right to share. If your content breaks these terms or someone’s rights and a third party makes a claim against us, you agree to cover our reasonable costs from that claim.',
        ],
      },
      {
        id: 'rules',
        heading: '4. Community rules',
        body: [
          'Do not use Choco to:',
          [
            'post or send anything illegal, including content that infringes copyright or other rights;',
            'harass, threaten, bully or dox anyone;',
            'promote hate or violence against people based on who they are;',
            'post sexual content involving minors, or sexual content without consent;',
            'spam, run scams or manipulate engagement;',
            'pretend to be another person or organization;',
            'upload malware, break or overload our systems, or get around blocks and restrictions;',
            'collect data from Choco with bots or scrapers without our written permission.',
          ],
        ],
      },
      {
        id: 'moderation',
        heading: '5. Reports and moderation',
        body: [
          'Anyone can report content or accounts they believe break these terms or the law. We review reports and may remove or limit content, or suspend or close accounts.',
          'When we take action against your content or account, we tell you what we did, which rule or law it is based on, whether it was automated, and how to appeal.',
          'You can appeal a decision through Feedback in your settings. A person reviews every appeal, and we reverse decisions we got wrong.',
        ],
      },
      {
        id: 'copyright',
        heading: '6. Copyright complaints',
        body: [
          'If you believe content on Choco infringes your copyright, send us a notice at [legal contact] with: the content’s link, the work you own, your contact details, and a statement that the notice is accurate and that you are the owner or authorized to act for them.',
          'We may remove the content and tell the person who posted it, who can respond with a counter-notice. We close the accounts of repeat infringers.',
        ],
      },
      {
        id: 'services',
        heading: '7. Other services',
        body: [
          'Choco uses other services, such as Clerk for sign-in and Google if you choose to sign in with Google. Their own terms apply to how you use them.',
          'Links to other websites are not under our control, and we are not responsible for them.',
        ],
      },
      {
        id: 'ending',
        heading: '8. Ending your account',
        body: [
          'You can delete your account at any time from Manage account.',
          'We may suspend or close your account if you seriously or repeatedly break these terms, if the law requires it, or to protect people or Choco. Unless the law or safety prevents it, we tell you in advance and explain why.',
          'Sections 3, 9 and 10 keep applying after your account ends.',
        ],
      },
      {
        id: 'liability',
        heading: '9. Disclaimers and liability',
        body: [
          'We work to keep Choco available and safe, but we provide it "as is". We do not promise it will always be available, error-free or suitable for a particular purpose.',
          'To the extent the law allows, we are not liable for indirect or consequential losses, or for content posted by other users. Nothing in these terms limits rights you have under consumer protection law.',
        ],
      },
      {
        id: 'changes',
        heading: '10. Changes to these terms',
        body: [
          'We may update these terms. For important changes, we tell you at least 30 days before they take effect, unless a change is needed sooner by law or for safety. If you keep using Choco after the change takes effect, the new terms apply. If you do not agree, you can delete your account.',
        ],
      },
      {
        id: 'contact',
        heading: '11. Contact',
        body: [
          'Questions about these terms? Send us feedback from your settings or write to [contact email], [operator postal address].',
          'These terms are governed by the laws of [country], without limiting rights you have where you live.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: '2026-11-28',
    summary: [
      'We collect what you give us (account, profile, posts, messages) and basic technical data.',
      'We use it to run Choco, keep it safe and improve it. We do not sell your data.',
      'Your profile and posts are public. Your messages are only visible to the people in the conversation.',
      'We share data only with providers that help run Choco, or when the law requires it.',
      'You can see, correct, export or delete your data at any time.',
    ],
    sections: [
      {
        id: 'controller',
        heading: '1. Who we are',
        body: [
          '[operator name] runs Choco and is responsible for your personal data ("controller"). Contact us at [privacy email] or [operator postal address].',
          '[If appointed: our data protection officer can be reached at [DPO email].]',
        ],
      },
      {
        id: 'data',
        heading: '2. What we collect',
        body: [
          'Data you give us:',
          [
            'Account: email address, username and password. Our sign-in provider, Clerk, stores your password in protected form. We never see it.',
            'Profile: name, bio and avatar.',
            'Content and activity: posts, comments, reactions, follows, blocks, messages, reports and feedback.',
          ],
          'Data we collect automatically:',
          [
            'Device and connection: IP address, browser, device type and language.',
            'Usage and security: sign-in times, new device checks and actions taken on your account.',
          ],
          'Data from others: if you sign in with Google, Google shares your name, email address and profile picture with us.',
        ],
      },
      {
        id: 'use',
        heading: '3. How and why we use it',
        body: [
          'We use your data only for these purposes, each with a legal basis:',
          [
            'To provide Choco: create your account, show your profile and posts, deliver messages and notifications (necessary for our contract with you).',
            'To keep Choco safe: verify sign-ins, prevent spam and abuse, and review reports (our legitimate interest in protecting users and the service, and legal obligations).',
            'To improve Choco: understand how features are used, mostly in aggregate (our legitimate interest in making Choco better).',
            'To meet legal duties: respond to lawful requests and keep required records (legal obligation).',
            'Anything else only with your consent, which you can withdraw at any time.',
          ],
          'We do not use your data for automated decisions that have legal or similarly significant effects on you.',
        ],
      },
      {
        id: 'visibility',
        heading: '4. Who can see your information',
        body: [
          [
            'Public: your username, name, bio, avatar, posts, comments, reactions and follows.',
            'Private: your email address, messages and blocks. Messages are visible only to the people in the conversation.',
            'Moderators: content that is reported, and the report itself, so we can review it.',
          ],
        ],
      },
      {
        id: 'sharing',
        heading: '5. Who we share it with',
        body: [
          'We do not sell or rent your personal data. We share it only with:',
          [
            'Service providers that process it for us under contract: Clerk (sign-in), Google (if you use Google sign-in) and [hosting provider] (servers and storage).',
            'Authorities, when the law requires it or to protect someone’s safety.',
            'A buyer or successor, if Choco is merged or sold. We will tell you before your data falls under a different policy.',
          ],
          'Some providers are outside your country. When we transfer data abroad, we use legal safeguards such as standard contractual clauses.',
        ],
      },
      {
        id: 'storage',
        heading: '6. Cookies and browser storage',
        body: [
          'We use only what Choco needs to work: cookies that keep you signed in, and browser storage for your language and theme. We do not use advertising or tracking cookies.',
        ],
      },
      {
        id: 'retention',
        heading: '7. How long we keep it',
        body: [
          [
            'Account, profile and content: for as long as you keep your account.',
            'After you delete your account: removed within 30 days, and from backups within 90 days.',
            'Security and sign-in logs: up to 12 months.',
            'Reports and moderation records: up to [period] after the decision, so we can handle appeals and repeat abuse.',
            'Data we must keep by law: for the period the law sets.',
          ],
        ],
      },
      {
        id: 'rights',
        heading: '8. Your rights and choices',
        body: [
          'You can:',
          [
            'see and correct your data in your profile and Manage account;',
            'delete your posts, comments or whole account;',
            'ask for a copy of your data in a portable format;',
            'object to or ask us to restrict how we use your data;',
            'withdraw consent at any time, without affecting earlier use;',
            'complain to your data protection authority.',
          ],
          'To use a right we cannot offer in the app, contact us. We reply within 30 days and may need to confirm your identity.',
        ],
      },
      {
        id: 'security',
        heading: '9. Security',
        body: [
          'We use encryption in transit, verified sign-ins and limited staff access to protect your data. No system is perfectly secure. If a breach puts you at risk, we will tell you and the authorities as the law requires.',
        ],
      },
      {
        id: 'children',
        heading: '10. Children',
        body: [
          'Choco is not for anyone under 16. If we learn that we collected data from someone under 16, we delete it. If you think this happened, contact us.',
        ],
      },
      {
        id: 'changes',
        heading: '11. Changes to this policy',
        body: [
          'We may update this policy. The date at the top shows the latest version. For important changes, we tell you in the app or by email before they take effect.',
        ],
      },
    ],
  },
}
