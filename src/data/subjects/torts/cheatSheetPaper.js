// Law of Torts: Complete Syllabus Cheat Sheet (Bullet-Point Revision Guide)
// Derived directly from Syllabus Topics, Statutory Provisions & Verified Case Laws in Law of Torts Answers
// Curated by Swayam Jain

export const cheatSheetPaper = {
  id: 'torts-cheat-sheet',
  title: '📌 Cheat Sheet (Syllabus + Cases)',
  description: 'Complete self-contained revision sheet in bullet points organized strictly by the Law of Torts syllabus—combining exact answer wording, tests, exceptions, and landmark case laws (Facts + Held) so nothing is left vague.',
  isPredictive: false,
  questions: [
    {
      id: 't-cs-1',
      qNum: 'Topic 1',
      marks: 10,
      question: 'Nature & Definition of Tort, Justice-Equity-Good Conscience, and Tort vs. Contract vs. Crime',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 1 • Foundations' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Section 2(m) of Limitation Act, 1963 • Salmond vs. Winfield • Royal Charters (1726, 1753) • Sec 9 CPC & Article 142 • Section 2(h) Contract Act, 1872 • Section 320 CrPC • Ubi jus ibi remedium.',
        sections: [
          {
            heading: '1. Meaning, Origin & Two Classic Definitions',
            paragraphs: [
              '<ul>' +
              '<li><strong>Etymology & Statutory Definition:</strong> Derived from the Latin <em>"Tortum"</em> meaning twisted or crooked (opposite of straight/<em>rectum</em>). Section 2(m) of the Limitation Act, 1963 defines a tort as a civil wrong which is not exclusively the breach of a contract or breach of a trust.</li>' +
              '<li><strong>Salmond\'s Definition (Pigeon-Hole Theory):</strong> A tort is a civil wrong whose remedy is a common law action for unliquidated damages, not exclusively a breach of contract or trust. Salmond argued there is a closed set of named torts ("pigeon-holes" like assault, libel, nuisance) and claims outside them fail.</li>' +
              '<li><strong>Winfield\'s Definition (Preferred by Courts):</strong> Tortious liability arises from breach of a duty primarily fixed by law towards persons generally, redressible by unliquidated damages. Winfield argued all unjustifiable harm is actionable unless a legal defence applies—allowing courts to create new torts (like negligence in <em>Donoghue</em> and privacy in <em>Puttaswamy</em>).</li>' +
              '<li><strong>Three Essentials of Any Tort:</strong> (1) A wrongful act or omission (moral wrongs alone are not enough), (2) Infringement of a legal right (<em>Injuria</em>), and (3) A legal remedy via unliquidated damages (<em>Ubi jus ibi remedium</em>: where there is a right, there is a remedy).</li>' +
              '<li><strong>Right in Rem vs. Right in Personam (Dr. Fraser):</strong> A tort violates a <em>right in rem</em> (available against the whole world, e.g., bodily safety, reputation, property), whereas a contract protects a <em>right in personam</em> (only against the specific contracting party).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Principle of Justice, Equity, and Good Conscience (Uncodified Indian Tort Law)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Why Needed in India:</strong> Unlike criminal or contract law, Law of Torts is uncodified in India. Under the Royal Charters (1726, 1753) and Civil Courts Acts, where no statute or custom applied, judges decided according to "Justice, Equity, and Good Conscience."</li>' +
              '<li><strong>How Applied:</strong> It means applying English Common Law rules <em>selectively</em>—only insofar as they suit Indian social conditions and constitutional values. Indian courts rejected harsh English doctrines like common employment and feudal sovereign immunity.</li>' +
              '<li><strong>Constitutional Link:</strong> Enshrined in <strong>Article 142</strong> empowering the Supreme Court to do "complete justice," enabling doctrines like Absolute Liability and public law compensation.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Key Distinctions: Tort vs. Breach of Contract vs. Crime',
            paragraphs: [
              '<ul>' +
              '<li><strong>Tort vs. Contract (Source & Privity):</strong> Tort duties are fixed by law (<em>right in rem</em>) requiring no privity, whereas Contract duties arise from mutual consent (<em>right in personam</em>) bound by strict privity.</li>' +
              '<li><strong>Tort vs. Contract (Damages, Motive & Minors):</strong> Tort awards always unliquidated damages (court-assessed) and motive matters in torts like nuisance/malicious prosecution; Contract often sets liquidated damages beforehand and motive is irrelevant. A minor is liable for independent torts (<em>Burnard</em>) though contracts are void <em>ab initio</em> (<em>Mohori Bibee</em>).</li>' +
              '<li><strong>Concurrent Liability:</strong> One negligent act (e.g., negligent surgeon or hotel safety failure) can create liability in both tort and contract, letting the victim pick the better remedy.</li>' +
              '<li><strong>Tort vs. Crime:</strong> Tort is a private wrong sued by the victim to get compensation (preponderance of probabilities; plaintiff can freely compromise). Crime is a public wrong against society prosecuted by the State to punish (proof beyond reasonable doubt; <em>mens rea</em> essential; settlement restricted by Sec 320 CrPC). Wrongs like assault and defamation trigger both civil tort and criminal actions.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '4. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Waghela Rajsanji v. Shekh Masludin (1887):</strong> <em>Facts:</em> Question of whether English common law bound an Indian minor\'s guardian covenant. <em>Held:</em> Privy Council ruled "justice, equity and good conscience" means English common law modified to suit Indian society.</li>' +
              '<li><strong>Donoghue v. Stevenson (1932):</strong> <em>Facts:</em> Friend bought Mrs. Donoghue an opaque ginger beer bottle containing a decomposed snail; she had no contract with the maker. <em>Held:</em> Lack of contractual privity cannot bar tort; manufacturer owes an independent <em>in rem</em> duty of care to consumers (overruling <em>Winterbottom v. Wright</em>).</li>' +
              '<li><strong>Klaus Mittelbachert v. East India Hotels Ltd. (1997):</strong> <em>Facts:</em> German co-pilot suffered quadriplegia diving into a defectively designed hotel pool. <em>Held:</em> Delhi HC awarded heavy damages allowing concurrent claims in contract and tort negligence.</li>' +
              '<li><strong>Ashby v. White (1703) & Subramanian Swamy v. UOI (2016):</strong> Confirm a tort is an actionable breach of a private right <em>in rem</em>, and wrongs like defamation carry dual civil (compensation) and criminal (Sec 499/500 IPC) liability.</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Tort = Twisted civil wrong violating a Right in Rem fixed by law (Winfield > Salmond) + Unliquidated damages + Adapted in India via Justice, Equity & Good Conscience (Waghela / M.C. Mehta).'
      }
    },
    {
      id: 't-cs-2',
      qNum: 'Topic 2',
      marks: 10,
      question: 'Injuria Sine Damno vs. Damnum Sine Injuria, Place of Motive & Malfeasance / Misfeasance / Non-feasance',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 2 • Foundational Maxims' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Maxims: Injuria Sine Damno, Damnum Sine Injuria, Ubi Jus Ibi Remedium • Malice in Law vs. Malice in Fact • Public Authority Liability.',
        sections: [
          {
            heading: '1. Injuria Sine Damno vs. Damnum Sine Injuria (Core Liability Boundary)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Word Breakdown:</strong> <em>Injuria</em> = infringement of an absolute legal right; <em>Damnum</em> = material loss, money loss, or physical harm; <em>Sine</em> = without.</li>' +
              '<li><strong>Injuria Sine Damno (Actionable Per Se):</strong> Infringement of a legal right WITHOUT any financial or physical loss. Always actionable because law protects sacred rights (voting, personal liberty, property trespass) even if zero money was lost.</li>' +
              '<li><strong>Damnum Sine Injuria (Not Actionable):</strong> Heavy financial or material loss WITHOUT violation of any legal right. Never actionable—courts do not shield people from lawful trade competition or lawful property use.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Place of Motive / Malice in Tort',
            paragraphs: [
              '<ul>' +
              '<li><strong>General Rule (Motive Irrelevant):</strong> Motive (ulterior reason like revenge or spite) is normally irrelevant. A lawful act does not become unlawful because of bad motive (<em>Mayor of Bradford v. Pickles</em>), and an unlawful act is not excused by a good motive.</li>' +
              '<li><strong>Malice in Law vs. Malice in Fact:</strong> <em>Malice in Law</em> means any intentional wrongful act without just excuse (no hatred needed—enough for most torts like false imprisonment). <em>Malice in Fact</em> means actual personal spite or ill-will.</li>' +
              '<li><strong>4 Exceptions Where Malice in Fact IS Essential:</strong> (1) Malicious prosecution, (2) Spiteful nuisance (<em>Christie v. Davey</em>, <em>Hollywood Silver Fox</em>), (3) Defeating Qualified Privilege in defamation, and (4) Tort of conspiracy with intent to injure.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Malfeasance, Misfeasance & Non-feasance (Plus Public Authority Rule)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Malfeasance (Doing what is ILLEGAL):</strong> Commission of an act wholly unlawful from the outset (e.g., trespass, assault, illegal demolition without notice); actionable <em>per se</em>.</li>' +
              '<li><strong>Misfeasance (Doing a LEGAL act CARELESSLY):</strong> Improper or negligent execution of a lawful act (e.g., surgeon leaving gauze inside patient; municipal crew digging a permitted road trench without warning lights).</li>' +
              '<li><strong>Non-feasance (NOT doing a MANDATORY duty):</strong> Total omission to perform a positive legal duty (e.g., municipality failing to maintain a crumbling bridge or open manhole).</li>' +
              '<li><strong>Public Authority Distinction:</strong> At early common law, public bodies had immunity for pure non-feasance of discretionary powers (<em>East Suffolk Rivers Catchment Board v. Kent, 1941</em>), though negligent repair created misfeasance liability. Modern Indian law holds municipal bodies strictly accountable for non-feasance when mandatory public safety duties are neglected.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '4. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Ashby v. White (1703) — Injuria Sine Damno:</strong> <em>Facts:</em> Returning officer maliciously blocked a qualified voter; his candidate still won (zero loss). <em>Held:</em> Liable. CJ Holt ruled every injury imports damage (<em>Ubi jus ibi remedium</em>).</li>' +
              '<li><strong>Bhim Singh v. State of J&K (1986) — Injuria Sine Damno:</strong> <em>Facts:</em> MLA unlawfully detained by police so he missed Assembly session, without changing the vote result. <em>Held:</em> SC awarded ₹50,000 exemplary compensation for pure breach of Art. 21 liberty.</li>' +
              '<li><strong>Gloucester Grammar School Case (1410) & Mogul Steamship Co. (1892) — Damnum Sine Injuria:</strong> <em>Facts:</em> Rival school forced fees down (40d to 12d), and shipping cartel undercut tea freight rates, causing heavy losses. <em>Held:</em> Not liable; lawful trade competition infringes no legal right. Similarly in <em>Chasemore v. Richards (1859)</em> (draining underground percolating water) and <em>Town Area Committee v. Prabhu Dayal (1975)</em> (demolishing unauthorized illegal shops).</li>' +
              '<li><strong>Mayor of Bradford v. Pickles (1895) vs. Christie v. Davey (1893):</strong> Pickles sank shafts on his own land to stop underground water out of greed -> NOT liable (lawful property act). Neighbor banged trays/whistles solely to ruin music lessons -> LIABLE in nuisance because spite showed unreasonableness.</li>' +
              '<li><strong>MCD v. Subhagwanti (1966) & Calveley (1989):</strong> 80-year-old Chandni Chowk clock tower collapsed killing shoppers -> MCD held liable for non-feasance (neglect of mandatory inspection). In <em>Calveley</em>, misfeasance in public office required proof of bad faith/malice, not mere administrative delay.</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Violating a right = Ashby/Bhim Singh (Wins); Harm without right breach = Gloucester/Pickles (Fails); Mal=Illegal, Mis=Lawful done badly, Non=No action on duty (MCD Clock Tower).'
      }
    },
    {
      id: 't-cs-3',
      qNum: 'Topic 3',
      marks: 10,
      question: 'Capacity to Sue and Be Sued in Tort (Minors, Foreign Sovereigns, Convicts, Insolvents, Corporations & Married Women)',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 3 • Capacity' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Indian Majority Act, 1875 • Order XXXII & Sections 84–86 CPC, 1908 • Indian Succession Act / Insolvency Acts • Married Women\'s Property Act, 1874 • Article 21.',
        sections: [
          {
            heading: '1. Minor (Below 18 Years — Indian Majority Act, 1875)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Capacity to Sue:</strong> Full right to sue, but procedurally must sue through a "Next Friend" (parent/guardian) under Order XXXII CPC. An unborn child (<em>en ventre sa mere</em>) can sue after live birth for prenatal injuries (<em>Walker v. Great Northern Rly</em>).</li>' +
              '<li><strong>Liability to Be Sued:</strong> Liable just like an adult for independent torts (if old enough to understand). <strong>Crucial Contract vs. Tort Rule:</strong> You CANNOT bypass a minor\'s contract immunity (<em>Mohori Bibee</em> void <em>ab initio</em>) by calling a breach of contract a tort (<em>Jennings v. Rundall</em>). Only torts truly outside the contract are actionable (<em>Burnard v. Haggis</em>).</li>' +
              '<li><strong>Parents\' Liability:</strong> Parents are NOT vicariously liable just for being parents. They are liable only for their own personal negligence (e.g., failing to confiscate a dangerous air-gun: <em>Bebee v. Sales</em>) or if the child acted as their servant/agent.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Foreign Sovereigns & Diplomats, Convicts, Insolvents, Married Women & Corporations',
            paragraphs: [
              '<ul>' +
              '<li><strong>Foreign Sovereigns & Ambassadors:</strong> Can sue to enforce private rights (Sec 84 CPC). Cannot be sued without prior written consent of the Central Government (Sec 86 CPC; diplomatic immunity).</li>' +
              '<li><strong>Convicts:</strong> Archaic common law rule of "civil death" (attainder) does NOT exist in India. Under Article 21, convicts keep full capacity to sue for torts like custodial torture or illegal violence (<em>Sunil Batra</em>).</li>' +
              '<li><strong>Insolvent / Bankrupt:</strong> Actions for <em>torts to property</em> pass automatically to the Official Assignee/Receiver for creditors. Actions for <em>purely personal torts</em> (assault, battery, slander, false imprisonment, emotional distress) stay with the insolvent personally (<em>Rose v. Buckett</em>). They stay liable to be sued, though unliquidated tort claims are not provable insolvency debts until converted into a court decree.</li>' +
              '<li><strong>Married Women:</strong> Old English "coverture" (husband and wife treated as one legal person) was abolished (UK Acts 1882 & 1935) and never applied to Indian personal laws; under Married Women\'s Property Act, 1874, wives sue and are sued independently.</li>' +
              '<li><strong>Corporations:</strong> Can sue for property/corporate defamation (not physical assault). Vicariously liable for servants\' torts in employment, but NOT for <em>ultra vires</em> acts outside corporate charter unless expressly authorized by the Board (<em>Poulton</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Jennings v. Rundall (1799) vs. Burnard v. Haggis (1863):</strong> In <em>Jennings</em>, minor hired a mare and rode it carelessly/excessively -> NOT liable (tort grew out of contract of hire). In <em>Burnard</em>, minor hired a horse told explicitly NOT to jump, yet lent it to jump a fence killing it -> LIABLE (independent positive wrong outside contract).</li>' +
              '<li><strong>Bebee v. Sales (1916):</strong> <em>Facts:</em> Father let 15-year-old son keep an air-gun despite prior warning; boy blinded another child. <em>Held:</em> Father held personally liable for his own negligence.</li>' +
              '<li><strong>Mirza Ali Akbar Kashani v. UAR (1966):</strong> <em>Facts:</em> Sued foreign state without Central Government permission. <em>Held:</em> Barred by mandatory immunity under Section 86 CPC.</li>' +
              '<li><strong>Sunil Batra v. Delhi Administration (1980):</strong> <em>Facts:</em> Death-row prisoner challenged Tihar Jail torture. <em>Held:</em> Convicts keep Article 21 dignity and full legal standing to sue for state torts.</li>' +
              '<li><strong>Rose v. Buckett (1901) & Poulton v. L&SW Rly Co. (1867):</strong> In <em>Rose</em>, bankrupt sued personally for trespass causing emotional humiliation (not property diminution). In <em>Poulton</em>, railway station master wrongly arrested passenger for horse freight -> company had no statutory power to arrest for freight (<em>ultra vires</em>), so company not liable.</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Minors -> Next Friend / independent tort only (Burnard vs Jennings); Diplomats -> Sec 86 consent (Mirza); Convicts -> Art 21 intact (Sunil Batra); Insolvents -> Property to Receiver, Personal to self (Rose).'
      }
    },
    {
      id: 't-cs-4',
      qNum: 'Topic 4',
      marks: 10,
      question: 'Causation ("But-For" Test) & Doctrine of Remoteness of Damages (Re Polemis vs. Wagon Mound & Thin Skull)',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 4 • Remoteness of Damages' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Maxim: In jure non remota causa sed proxima spectatur (In law, not the remote cause, but the proximate cause is regarded) • Causation vs. Remoteness.',
        sections: [
          {
            heading: '1. Step 1 (Causation in Fact) vs. Step 2 (Legal Remoteness)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Core Principle:</strong> One negligent act can set off an endless domino chain. The law refuses liability for infinite consequences; under <em>In jure non remota causa sed proxima spectatur</em>, liability attaches only to the <em>proximate</em> cause, not remote outcomes.</li>' +
              '<li><strong>Step 1 — Causation in Fact ("But-For" Test):</strong> Would the plaintiff have suffered harm <em>but for</em> the defendant\'s act? (<em>Barnett v. Chelsea Hospital</em>). Also note <em>The Liesbosch Dredger (1933)</em>: extra financial losses caused only because the victim was too poor to quickly replace a sunk ship were held too remote.</li>' +
              '<li><strong>Step 2 — Novus Actus Interveniens (Breaking the Chain):</strong> An independent, voluntary act of a third party breaks causation and excuses the first tortfeasor—HOWEVER, an instinctive self-preservation reflex does NOT break the chain (<em>Scott v. Shepherd</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Two Historical Tests of Remoteness & The Thin Skull Exception',
            paragraphs: [
              '<ul>' +
              '<li><strong>Old Rule — Test of Directness (Re Polemis, 1921):</strong> If a reasonable person could foresee <em>any</em> damage at all, the defendant was liable for ALL direct physical consequences that followed, no matter how weird or unexpected.</li>' +
              '<li><strong>Modern Rule — Test of Reasonable Foreseeability (The Wagon Mound No. 1, 1961):</strong> Overruled <em>Re Polemis</em> as unfair. Defendant is liable ONLY for consequences of a kind or type that a reasonable, prudent person could reasonably foresee at the time of the act.</li>' +
              '<li><strong>Crucial Qualification — Eggshell / Thin Skull Rule (Smith v. Leech Brain, 1962):</strong> "You must take your victim as you find him." As long as the <em>type</em> of physical injury was reasonably foreseeable (e.g., a minor burn), the defendant pays for the entire fatal result even if worsened by the victim\'s hidden medical vulnerability.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Re Polemis & Furness, Withy & Co. (1921) — Old Test:</strong> <em>Facts:</em> Stevedores dropped a plank into a ship hold filled with petrol vapour; a spark ignited and destroyed the entire ship. <em>Held:</em> Even though fire wasn\'t foreseeable (only denting was), destroying the ship was a direct physical consequence -> defendant liable.</li>' +
              '<li><strong>The Wagon Mound No. 1 (Overseas Tankship v. Morts Dock, 1961) — Modern Rule:</strong> <em>Facts:</em> Ship spilled furnace oil in Sydney Harbour; two days later, wharf welding sparks ignited floating cotton waste, setting the oil ablaze and burning the wharf. <em>Held:</em> Privy Council overruled <em>Re Polemis</em>. Fire from oil on water was not reasonably foreseeable to engineers -> defendant NOT liable for fire damage.</li>' +
              '<li><strong>Smith v. Leech Brain & Co. (1962) — Thin Skull Rule:</strong> <em>Facts:</em> Molten metal splashed due to employer\'s negligence, slightly burning a worker\'s lip; the burn activated pre-malignant tissue causing terminal cancer. <em>Held:</em> Employer fully liable for death because a physical burn injury was foreseeable.</li>' +
              '<li><strong>Scott v. Shepherd (1773) — Squib Case (Reflex Intervening Act):</strong> <em>Facts:</em> Defendant threw a lighted firework squib into a crowded market; two stallholders instinctively tossed it onward to save their stalls, blinding the plaintiff. <em>Held:</em> Reflex acts in self-preservation do not break the chain; original thrower remained proximately liable.</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Causation ("But-for") -> Directness (Re Polemis) OVERRULED BY Reasonable Foreseeability (Wagon Mound No. 1) + Eggshell Skull (Smith v. Leech Brain) + Instinctive Reflex doesn\'t break chain (Scott).'
      }
    },
    {
      id: 't-cs-5',
      qNum: 'Topic 5',
      marks: 10,
      question: 'General Defences & Volenti Non Fit Injuria (With Rescue Cases & Statutory Exceptions)',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 5 • General Defences' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Maxims: Volenti non fit injuria • Scienti non fit injuria • Vis Major (Act of God) • Ex turpi causa non oritur actio • Statutory Authority.',
        sections: [
          {
            heading: '1. Volenti Non Fit Injuria (Voluntary Consent) & When Courts Refuse It',
            paragraphs: [
              '<ul>' +
              '<li><strong>Meaning & Two Mandatory Essentials:</strong> "To a willing mind, no injury is done." Defendant must prove BOTH: (1) Full knowledge of the risk (<em>Scienti</em>) AND (2) Free, voluntary consent to run that risk (<em>Volenti</em>) — applies to sports spectators and medical surgery consent.</li>' +
              '<li><strong>Crucial Rule — Knowledge != Consent:</strong> The maxim is <em>Volenti</em>, NOT <em>Scienti</em>. Merely knowing a hazard (e.g., an employee fearing job loss who complains yet keeps working near danger) is NOT voluntary consent (<em>Smith v. Baker</em>).</li>' +
              '<li><strong>4 Exceptions Where Courts REFUSE Volenti:</strong> (1) <strong>Rescue Cases:</strong> Rescuer acting under moral duty to save human life endangered by defendant\'s negligence is protected (Cardozo: <em>"Danger invites rescue"</em> in <em>Wagner</em>; limited only if reckless or saving trivial property with zero life peril in <em>Cutler</em>); (2) <strong>Breach of Mandatory Statutory Duty:</strong> Employer cannot plead worker consented to unfenced factory machinery (<em>Baddeley v. Granville</em>); (3) <strong>Consent by Fraud/Duress/Fear:</strong> Consent isn\'t free; (4) <strong>Defendant\'s Negligence:</strong> Consenting to sports/surgery never covers reckless negligence.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Six Other General Defences + Invalid Defences',
            paragraphs: [
              '<ul>' +
              '<li><strong>Act of God (Vis Major) vs. Inevitable Accident:</strong> <em>Act of God</em> is caused solely by extraordinary, unforeseeable natural forces with zero human intervention (unprecedented cloudburst/earthquake). <em>Inevitable Accident</em> involves human agency where despite all ordinary care and skill, harm could not be prevented.</li>' +
              '<li><strong>Private Defence:</strong> Using reasonable, proportionate immediate force to defend life, family, or property; setting hidden deadly traps without warning loses protection (<em>Bird v. Holbrook</em>).</li>' +
              '<li><strong>Necessity:</strong> Intentionally causing minor harm to avert a massive public calamity (throwing cargo overboard to save sinking ship; pulling down a house as a firebreak).</li>' +
              '<li><strong>Statutory Authority (Absolute vs. Conditional):</strong> Harm inevitably flowing from Parliament-authorized activity is excused under <em>Absolute Authority</em> (railway sparks — <em>Vaughan</em>); under <em>Conditional Authority</em>, task must be executed without creating a nuisance (<em>Metropolitan Asylum District v. Hill</em>).</li>' +
              '<li><strong>Plaintiff the Wrongdoer (Ex turpi causa):</strong> Someone committing an unlawful crime cannot claim damages arising out of their own illegal act. <strong>Note:</strong> Honest <em>Mistake of Fact</em> is NO defence in strict/intentional torts (<em>Consolidated Co. v. Curtis</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Hall v. Brooklands Auto Racing Club (1933) & Wooldridge v. Sumner (1963):</strong> Spectator hit by racing car flying over barrier / photographer hit at elite horse competition -> <em>Volenti</em> succeeded for obvious inherent sporting risks without reckless disregard.</li>' +
              '<li><strong>Smith v. Baker & Sons (1891) — Scienti vs. Volenti:</strong> <em>Facts:</em> Quarryman knew a crane swung heavy stones overhead, complained, kept working for wages, and got crushed. <em>Held:</em> Employer liable; economic necessity/knowledge is not voluntary consent.</li>' +
              '<li><strong>Haynes v. Harwood (1935) & Baker v. T.E. Hopkins (1959) — Rescue Exception:</strong> Constable stopped bolted runaway horses saving women/children (<em>Haynes</em>), and Dr. Baker descended a toxic well to rescue gassed workers and died (<em>Baker</em>) -> <em>Volenti</em> completely rejected in both; negligent wrongdoers held liable.</li>' +
              '<li><strong>Nichols v. Marsland (1876) vs. Greenock Corp. v. Caledonian Rly (1917) — Act of God:</strong> Unprecedented cloudburst bursting artificial lakes -> Act of God succeeded (<em>Nichols</em>). Altering stream bed with a paddling pool that overflowed during heavy rain -> Act of God FAILED because heavy rain must be anticipated by engineers (<em>Greenock</em>).</li>' +
              '<li><strong>Stanley v. Powell (1891) & Holmes v. Mather (1875) — Inevitable Accident:</strong> Pheasant shot ricocheted off oak tree blinding friend (<em>Stanley</em>), and horses stung by wasp bolted despite skillful driver (<em>Holmes</em>) -> Not liable (Inevitable Accident).</li>' +
              '<li><strong>Vaughan v. Taff Vale Rly (1860) vs. Metropolitan Asylum v. Hill (1881) & Curtis (1892):</strong> Authorised railway engine sparks -> immune (<em>Vaughan</em>); smallpox hospital built in crowded residential suburb -> enjoined as conditional power (<em>Hill</em>); innocent auctioneer selling stolen client furniture -> liable because mistake is no defence to conversion (<em>Curtis</em>).</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Volenti needs Knowledge + Free Consent (NOT Smith v. Baker or Haynes/Baker Rescuers); Vis Major (Nichols) vs Inevitable Accident (Stanley); Mistake = No defence (Curtis).'
      }
    },
    {
      id: 't-cs-6',
      qNum: 'Topic 6',
      marks: 10,
      question: 'Trespass to Person: Assault, Battery, False Imprisonment, Nervous Shock & Defences',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 6 • Trespass to Person' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Intentional Torts • Actionable Per Se • Article 21 of Constitution • IPC Sections 350 (Criminal Force), 351 (Assault), 339–340 (Wrongful Restraint/Confinement).',
        sections: [
          {
            heading: '1. Core Nature & The Three Classic Forms',
            paragraphs: [
              '<ul>' +
              '<li><strong>Three Hallmarks of Trespass to Person:</strong> (1) <em>Direct & Immediate</em> physical interference (throwing water = trespass; banana peel causing later slip = indirect negligence), (2) <em>Intentional/reckless</em>, and (3) <em>Actionable Per Se</em> (no injury, pain, or financial loss required).</li>' +
              '<li><strong>1. Assault (Threat / Apprehension):</strong> Intentional act causing <em>reasonable apprehension of imminent battery</em> in the victim\'s mind. No physical contact needed, but defendant must have apparent immediate capability (shaking a fist close up = assault; insulting over phone = not assault). Mere words without threatening gestures are usually not assault, and calming words can negate it (<em>Tuberville v. Savage</em>).</li>' +
              '<li><strong>2. Battery (Actual Unlawful Force):</strong> Intentional, direct application of physical force without consent or excuse. Pain/violence is unnecessary: spitting, pulling a chair away, throwing water, or cutting hair all qualify (<em>Cole v. Turner</em>). Casual touching in a crowded bus is impliedly consented. Assault often precedes Battery, though you can have Assault alone (stopped in time) or Battery alone (hit from behind while asleep).</li>' +
              '<li><strong>3. False Imprisonment (Total Restraint):</strong> Total deprivation of bodily liberty in all directions for any duration without lawful justification. Physical walls/bars aren\'t required (threats in open street, moving car), and the victim can even be asleep/unaware (<em>Meering v. Grahame-White Aviation</em>). Crucial limit: if ANY reasonable way out exists, it is NOT false imprisonment (<em>Bird v. Jones</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Intentional Nervous Shock (Wilkinson v. Downton) & Defences',
            paragraphs: [
              '<ul>' +
              '<li><strong>Wilful Emotional/Psychiatric Harm:</strong> Even without contact or immediate impact threat, wilfully telling a false, shocking statement calculated to injure safety and causing real psychiatric/physical illness is actionable (<em>Wilkinson v. Downton</em>).</li>' +
              '<li><strong>4 Recognized Defences:</strong> (1) Consent (sports like boxing, surgery), (2) Private Defence (reasonable proportionate force), (3) Lawful Authority (police arrest under valid warrant/CrPC), and (4) Moderate parental or school authority.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Stephens v. Myers (1830) — Assault:</strong> <em>Facts:</em> Angry man marched toward meeting chairman with clenched fist threatening to pull him out of his chair, stopped just inches away. <em>Held:</em> Liable for assault because advancing created reasonable fear of immediate violence.</li>' +
              '<li><strong>Cole v. Turner (1704) — Battery:</strong> <em>Held:</em> Lord Holt famously ruled: <em>"The least touching of another in anger is a battery,"</em> while gentle passing in a crowd is not.</li>' +
              '<li><strong>Bird v. Jones (1845) — False Imprisonment:</strong> <em>Facts:</em> Bridge footpath was fenced off for boat race viewing; plaintiff couldn\'t walk forward, though free to stand or walk back. <em>Held:</em> NOT false imprisonment—partial obstruction is not total confinement.</li>' +
              '<li><strong>Bhim Singh v. State of J&K (1986) — False Imprisonment & Art. 21:</strong> <em>Facts:</em> Police illegally detained MLA en route to Assembly vote. <em>Held:</em> Flagant false imprisonment & Art. 21 violation -> ₹50,000 exemplary damages.</li>' +
              '<li><strong>Wilkinson v. Downton (1897) — Nervous Shock:</strong> <em>Facts:</em> Malicious practical joker falsely told a wife her husband broke both legs in an accident, triggering severe psychiatric breakdown. <em>Held:</em> Liable for wilful infliction of physical/nervous shock.</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Assault = Fear of immediate hit (Stephens); Battery = Least touch in anger (Cole); False Imprisonment = TOTAL block in all directions (Bird v. Jones; Bhim Singh); Nervous Shock = Wilkinson.'
      }
    },
    {
      id: 't-cs-7',
      qNum: 'Topic 7',
      marks: 10,
      question: 'Trespass to Land (Quare Clausum Fregit), Airspace/Subsoil, Trespass Ab Initio, Remedies & Defences',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 7 • Trespass to Land' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Trespass Quare Clausum Fregit • Cujus est solum maxim • Section 6 Specific Relief Act, 1963 • Section 2(12) CPC (Mesne Profits) • Section 441 IPC.',
        sections: [
          {
            heading: '1. Nature, 3 Ways Committed & Airspace/Subsoil Rules',
            paragraphs: [
              '<ul>' +
              '<li><strong>Core Rule (Protects Possession & Actionable Per Se):</strong> Direct, intentional physical interference with another\'s <em>actual lawful possession</em> (even a tenant can sue the landlord!). Actionable without any physical harm or damage. (Compare Private Nuisance: indirect smoke/noise, requires substantial damage/discomfort, can become 20-yr easement).</li>' +
              '<li><strong>3 Ways Committed:</strong> (1) <em>Entering</em> land without permission (or misusing a public highway beyond transit: <em>Harrison v. Duke of Rutland</em>), (2) <em>Remaining</em> after license/guest permission is revoked, and (3) <em>Placing objects</em> on land (dumping trash, driving nails—creates a <em>Continuing Trespass</em> giving fresh daily suits).</li>' +
              '<li><strong>Airspace & Subsoil (Cujus Est Solum Rationalized):</strong> Lower airspace needed for ordinary enjoyment IS protected (<em>Kelsen</em>); high-altitude overhead flights are NOT trespass (<em>Bernstein v. Skyviews</em>); direct subterranean drilling/tunneling beneath land IS trespass (<em>Star Energy v. Bocardo</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Trespass Ab Initio, Remedies & Defences',
            paragraphs: [
              '<ul>' +
              '<li><strong>Trespass Ab Initio (Six Carpenters\' Case, 1610):</strong> When someone enters under <em>authority of law</em> (police warrant, tax officer, public inn) and commits a <em>positive misfeasance</em> (active abuse like smashing goods), they become a trespasser from moment zero (<em>ab initio</em>). Mere non-feasance (not paying a bill) does NOT trigger it!</li>' +
              '<li><strong>4 Judicial Remedies + 2 Self-Help Remedies:</strong> Judicial: (1) Damages (nominal/compensatory/exemplary), (2) Prohibitory/Mandatory Injunction, (3) Possession recovery within 6 months under Sec 6 Specific Relief Act (regardless of title), (4) Mesne profits (Sec 2(12) CPC). Extra-judicial: (1) Expulsion using reasonable force (<em>molliter manus imposuit</em>), (2) Distress Damage Feasant (seizing stray animals <em>while doing damage</em>).</li>' +
              '<li><strong>5 Defences:</strong> (1) Leave & License (consent), (2) Statutory Authority/valid search warrant (without clear statutory power, state entry is trespass: <em>Entick v. Carrington</em>), (3) Necessity (stop wildfire), (4) Lawful Abatement of nuisance / recaption of stolen goods, (5) Prescription Easement.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Six Carpenters\' Case (1610) — Trespass Ab Initio:</strong> <em>Facts:</em> Six carpenters entered an inn (law-permitted), drank wine, paid for first pot, then refused to pay for second pot. <em>Held:</em> Not trespassers <em>ab initio</em> because refusing to pay was mere omission (non-feasance), whereas rule requires active positive misfeasance.</li>' +
              '<li><strong>Entick v. Carrington (1765):</strong> <em>Facts:</em> King\'s messengers broke into private house under a vague general warrant searching papers. <em>Held:</em> Every invasion of private property, however minute, is trespass unless backed by specific law.</li>' +
              '<li><strong>Kelsen v. Imperial Tobacco (1957) vs. Bernstein v. Skyviews (1978) & Bocardo (2010):</strong> Ad sign poking 8 inches into shop\'s lower airspace -> mandatory injunction granted (<em>Kelsen</em>); airplane photo at high altitude -> NOT trespass (<em>Bernstein</em>); diagonal oil drilling 800 ft underground -> actionable subsoil trespass (<em>Star Energy v. Bocardo</em>).</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Protects possession per se -> Lower sky/subsoil yes (Kelsen/Bocardo), high plane no (Bernstein) -> Trespass Ab Initio needs positive misfeasance, not unpaid bills (Six Carpenters).'
      }
    },
    {
      id: 't-cs-8',
      qNum: 'Topic 8',
      marks: 10,
      question: 'Negligence, Medical Negligence (Bolam Test), Contributory Negligence & Res Ipsa Loquitur',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 8 • Negligence' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Winfield\'s Definition • Neighbour Principle (Donoghue) • Bolam Test • Law Reform (Contributory Negligence) Act, 1945 • Section 106 Evidence Act, 1872.',
        sections: [
          {
            heading: '1. Meaning & 3 Essentials of Negligence + Bolam Test (Medical Negligence)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Definition (Winfield):</strong> Breach of a legal duty to take care which results in undesired damage to the plaintiff.</li>' +
              '<li><strong>3 Mandatory Ingredients:</strong> (1) <em>Legal Duty of Care</em> — Lord Atkin\'s <strong>Neighbour Principle</strong> (<em>Donoghue v. Stevenson</em>): take reasonable care to avoid acts/omissions reasonably foreseeable to injure neighbours (those closely and directly affected); Lord Macmillan added <em>"the categories of negligence are never closed"</em>; (2) <em>Breach of Duty</em> — failing the objective standard of an ordinary prudent person (<em>Blyth v. Birmingham Waterworks</em>: weighing risk vs. precaution cost in <em>Bolton v. Stone</em>; judged by medical knowledge of the time, not hindsight — <em>Roe v. Minister of Health</em>); (3) <em>Consequential Damage</em> not too remote.</li>' +
              '<li><strong>Medical Negligence & Bolam Test:</strong> A doctor is NOT negligent if acting in line with a practice accepted as proper by a responsible body of skilled peers (<em>Bolam</em>, adopted in <em>Jacob Mathew v. State of Punjab</em>). Under <em>Dr. Laxman Joshi v. Trimbak Bapu (1969)</em>, doctors owe 3 duties: deciding to take the case, deciding treatment, and administering it properly.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Contributory Negligence (3 Stages) & Res Ipsa Loquitur',
            paragraphs: [
              '<ul>' +
              '<li><strong>Contributory Negligence:</strong> Plaintiff also failed to take reasonable care for personal safety, contributing to injury. <em>Stage 1 (Old Complete Bar):</em> even 1% plaintiff fault = zero damages (<em>Butterfield</em>). <em>Stage 2 (Last Opportunity Rule):</em> if defendant had the last clear chance to avoid accident and failed, defendant pays 100% (<em>Davies v. Mann</em>). <em>Stage 3 (Modern Apportionment):</em> court reduces damages in proportion to plaintiff\'s % fault (inspired by 1945 UK Act).</li>' +
              '<li><strong>Res Ipsa Loquitur ("The thing speaks for itself"):</strong> Evidentiary rule (Sec 106 Evidence Act) shifting burden onto defendant so negligence is presumed when 3 conditions hold (<em>Scott v. London Docks</em>): (1) Instrument under defendant\'s <em>exclusive control</em>, (2) Accident wouldn\'t happen in ordinary course without negligence, and (3) No known explanation from plaintiff (e.g., mop left inside abdomen; rebuttable if defendant proves full care).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Donoghue v. Stevenson (1932) — Neighbour Principle:</strong> <em>Facts:</em> Decomposed snail poured from opaque ginger beer bottle bought by friend; consumer fell sick. <em>Held:</em> Manufacturer owes direct tort duty of care to ultimate consumer without needing a contract.</li>' +
              '<li><strong>Roe v. Minister of Health (1954) — State-of-the-Art Rule:</strong> <em>Facts:</em> Invisible micro-cracks in glass ampoules let phenol contaminate spinal anaesthetic causing paralysis; cracks were unknown to 1947 science. <em>Held:</em> Hospital NOT liable; do not judge 1947 by 1954 hindsight spectacles.</li>' +
              '<li><strong>Butterfield v. Forrester (1809) vs. Davies v. Mann (1842) — Contributory Negligence:</strong> Reckless horse rider hit unlawful pole in daylight -> barred (<em>Butterfield</em>). Negligently fettered donkey on highway killed by speeding wagon -> driver had Last Clear Opportunity to stop, so driver liable (<em>Davies</em>).</li>' +
              '<li><strong>Byrne v. Boadle (1863) & MCD v. Subhagwanti (1966) — Res Ipsa Loquitur:</strong> Flour barrel rolled out of warehouse window hitting pedestrian (<em>Byrne</em>), and 80-year Chandni Chowk clock tower collapsed in fair weather (<em>Subhagwanti</em>) -> exclusive control + speaks for itself -> defendant liable.</li>' +
              '<li><strong>Jacob Mathew v. State of Punjab (2005) & Spring Meadows Hospital (1998):</strong> Adopted <em>Bolam</em> (gross lack of competence needed for doctor liability), while in <em>Spring Meadows</em> hospital + unqualified nurse injecting child were both held liable for brain damage.</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Negligence = Duty (Donoghue) + Breach (Blyth/Bolam) + Damage; Contributory = Butterfield -> Davies Last Opportunity -> % Apportionment; Res Ipsa = Byrne flour barrel & MCD Clock Tower.'
      }
    },
    {
      id: 't-cs-9',
      qNum: 'Topic 9',
      marks: 10,
      question: 'Strict Liability (Rylands) vs. Absolute Liability (M.C. Mehta) & Vicarious Liability',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 9 • No-Fault & Vicarious Liability' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Blackburn Formula (1868) • M.C. Mehta / Art. 21 • Public Liability Insurance Act, 1991 • NGT Act, 2010 • Qui facit per alium facit per se & Respondeat Superior • Sec 25–26 Partnership Act, 1932.',
        sections: [
          {
            heading: '1. Strict Liability (Rylands v. Fletcher) vs. Absolute Liability (M.C. Mehta)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Strict Liability Rule (3 Essentials):</strong> Blackburn\'s rule: anyone who brings and keeps a <em>dangerous thing</em> onto land for a <em>non-natural use</em> (industrial reservoir/chemicals, not domestic pipes) keeps it at their peril and is strictly liable without fault if it <em>escapes</em> outside their premises (No escape inside factory = no strict liability: <em>Read v. J. Lyons & Co.</em>).</li>' +
              '<li><strong>5 Loophole Exceptions in Strict Liability:</strong> (1) Act of God (<em>Nichols</em>), (2) Sabotage/Act of Stranger (<em>Box v. Jubb</em>), (3) Plaintiff\'s Consent/Common Benefit (<em>Carstairs v. Taylor</em>), (4) Plaintiff\'s own fault (<em>Ponting v. Noakes</em>), (5) Statutory Authority (<em>Green v. Chelsea Waterworks</em>).</li>' +
              '<li><strong>India\'s Indigenous Absolute Liability (M.C. Mehta, 1987 — post-Bhopal):</strong> CJI Bhagwati discarded Victorian exceptions for <em>hazardous or inherently dangerous enterprises</em>: (1) Absolute non-delegable duty, (2) Covers harm BOTH inside and outside premises (escape NOT required), (3) <strong>ZERO EXCEPTIONS</strong> (neither Act of God nor sabotage excuses), and (4) <strong>Deep-Pocket Theory</strong> scaling compensation to enterprise wealth (<em>Enviro-Legal Action</em> Polluter Pays; PLIA 1991 & NGT Act 2010).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Vicarious Liability (Liability for Another\'s Tort)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Two Maxims & Three Relationships:</strong> <em>Qui facit per alium facit per se</em> (acting through another = acting oneself) + <em>Respondeat Superior</em> (master has deeper pockets & chooses servant). Arises in: (1) Master–Servant, (2) Principal–Agent (actual/apparent authority), (3) Firm Partners (Sec 25–26 Partnership Act: jointly & severally liable).</li>' +
              '<li><strong>Servant vs. Independent Contractor (2 Tests):</strong> Servant under <em>Contract of Service</em> (Control Test: employer directs what & how; Denning\'s <em>Integration Test</em> in <em>Stevenson v. MacDonald</em>: integrated into core business) -> Master LIABLE. Independent Contractor under <em>Contract for Services</em> -> Master NOT liable (except illegal direction, <em>Rylands</em>, highway danger, or non-delegable statutory duty).</li>' +
              '<li><strong>Course of Employment (Salmond Rule) vs. "Frolic of His Own":</strong> Master liable for authorized acts OR wrongful/prohibited modes of doing an authorized job; master EXONERATED only if servant goes on a completely separate personal errand ("frolic of his own" — <em>Joel v. Morison</em> / <em>Storey v. Ashton</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Rylands v. Fletcher (1868) vs. Read v. J. Lyons (1947):</strong> Reservoir built by hired contractors flooded adjoining mines through hidden shafts -> owner STRICTLY liable despite zero personal negligence (<em>Rylands</em>). Munitions inspector hurt by blast INSIDE factory -> NO strict liability because nothing escaped boundary (<em>Read</em>).</li>' +
              '<li><strong>M.C. Mehta v. UOI (1987) & Union Carbide (1989) & Prabhakaran (2008):</strong> Delhi Shriram Oleum gas leak -> Absolute Liability with zero defences + Deep-Pocket damages (<em>Mehta</em>); $470M Bhopal settlement (<em>Union Carbide</em>); passenger train boarding injury -> Railways strictly/absolutely liable under welfare carrier rules (<em>Prabhakaran</em>).</li>' +
              '<li><strong>Limpus v. London General Omnibus Co. (1862) & Century Insurance (1942):</strong> Bus driver raced/obstructed rival bus defying company ban (<em>Limpus</em>), and petrol tanker driver lit a cigarette match while unloading causing explosion (<em>Century</em>) -> employers vicariously liable as improper modes of authorized driving/delivery.</li>' +
              '<li><strong>Lloyd v. Grace, Smith & Co. (1912) & State of Rajasthan v. Vidhyawati (1962):</strong> Solicitor clerk defrauded widowed client using firm\'s apparent authority -> firm liable (<em>Lloyd</em>); State driver killed pedestrian returning jeep from workshop -> State vicariously liable like ordinary master (<em>Vidhyawati</em>).</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Strict Liability (Rylands = escape + 5 defences) -> Absolute Liability (Mehta = hazardous industry + zero defences + Deep Pocket); Vicarious = Contract of Service + Course of Employment (not Frolic).'
      }
    },
    {
      id: 't-cs-10',
      qNum: 'Topic 10',
      marks: 10,
      question: 'Nuisance: Public vs. Private Nuisance, Special Damage, Invalid Defences & Remedies',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 10 • Nuisance' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Maxim: Sic utere tuo ut alienum non laedas • Section 268 IPC & Section 133 CrPC • Specific Relief Act, 1963.',
        sections: [
          {
            heading: '1. Meaning & Public Nuisance vs. Private Nuisance',
            paragraphs: [
              '<ul>' +
              '<li><strong>Meaning (Nuire/Nocere = to annoy/hurt):</strong> Unlawful, indirect/consequential interference with a person\'s use or enjoyment of land (noise, smoke, vibrations, smells; Winfield). Whereas Trespass is direct physical entry actionable <em>per se</em>, Nuisance requires substantial discomfort or damage.</li>' +
              '<li><strong>Public Nuisance (Crime Sec 268 IPC + Summary Removal Sec 133 CrPC):</strong> Unreasonable interference affecting the public at large (obstructing highway, polluting town river). Can NEVER be legalized by 20-year prescription. <strong>When can a private citizen sue in Tort?</strong> ONLY by proving <strong>Direct + Special Damage</strong> over and above what the general public suffers (<em>Rose v. Miles</em>).</li>' +
              '<li><strong>Private Nuisance (Civil Tort — 3 Essentials & 2 Types):</strong> Must show (1) <em>Unreasonable interference</em> judged by ordinary reasonable person, NOT abnormal sensitivity (<em>Robinson v. Kilvert</em>), (2) <em>Continuous/repetitive</em> act, and (3) <em>Substantial damage</em>. Covers: (a) <strong>Physical damage to property</strong> (locality irrelevant — <em>St. Helen\'s Smelting</em>) and (b) <strong>Discomfort/health</strong> (where malice turns lawful acts into nuisance — <em>Hollywood Silver Fox</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Four Invalid Defences (What Defendants CANNOT Plead) & Remedies',
            paragraphs: [
              '<ul>' +
              '<li><strong>1. "Coming to the Nuisance" is NO Defence:</strong> Buying/building property next to an already noisy factory does not excuse the nuisance (<em>Sturges v. Bridgman</em>).</li>' +
              '<li><strong>2. Public Benefit/Utility is NO Defence:</strong> Feeding workers or providing jobs cannot justify noxious fumes (<em>Adams v. Ursell</em>).</li>' +
              '<li><strong>3. Reasonable Care & Best Machinery is NO Defence:</strong> Using modern equipment doesn\'t excuse nuisance if substantial interference persists (same for pleading "others also pollute").</li>' +
              '<li><strong>3 Remedies Available:</strong> (1) <strong>Injunction</strong> (primary remedy: stop noisy/smelly operation), (2) <strong>Damages</strong> (for property loss or discomfort), and (3) <strong>Abatement</strong> (extra-judicial self-help cutting overhanging branches — <em>Lemmon v. Webb</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Rose v. Miles (1815) — Public Nuisance Special Damage:</strong> <em>Facts:</em> Defendant moored barge blocking public canal, forcing plaintiff to unload cargo onto wagons at extra cost. <em>Held:</em> Direct extra financial loss above general public constituted actionable Special Damage.</li>' +
              '<li><strong>St. Helen\'s Smelting Co. v. Tipping (1865) — Property Damage:</strong> <em>Facts:</em> Copper smelter fumes killed trees/crops on plaintiff\'s estate in an industrial town. <em>Held:</em> For physical property damage, industrial locality is NO excuse; defendant liable.</li>' +
              '<li><strong>Hollywood Silver Fox Farm v. Emmett (1936) — Spite/Malice:</strong> <em>Facts:</em> Neighbour spitefully fired shotguns near boundary to frighten sensitive breeding vixens into devouring cubs. <em>Held:</em> Malicious motive converted ordinarily lawful gun-firing into actionable nuisance.</li>' +
              '<li><strong>Robinson v. Kilvert (1889) — Hypersensitivity:</strong> <em>Facts:</em> Mild cellar heat from box-making dried out unusually delicate brown paper upstairs. <em>Held:</em> NOT liable; law protects ordinary use, not abnormal sensitivity.</li>' +
              '<li><strong>Sturges v. Bridgman (1879) & Adams v. Ursell (1913):</strong> Doctor building clinic beside 20-year-old noisy confectioner got an injunction (coming to nuisance no defence); useful fried-fish shop enjoined for smelly fumes (public benefit no defence).</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Public Nuisance = Sec 268 IPC + Special Damage needed for private suit (Rose); Private = Physical harm (Tipping) OR Discomfort (Hollywood spite yes, Robinson hypersensitivity no); Coming to nuisance = No defence (Sturges).'
      }
    },
    {
      id: 't-cs-11',
      qNum: 'Topic 11',
      marks: 10,
      question: 'Sovereign Immunity & Constitutional Torts + Defamation (Libel vs. Slander & Criminal Defamation)',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 11 • State Liability & Defamation' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Rex non potest peccare • Sec 65 GOI Act 1858 • Article 300(1), Article 21, Articles 32 & 226 • Sections 499 & 500 IPC / Section 356 BNS • Article 19(1)(a) & 19(2).',
        sections: [
          {
            heading: '1. Sovereign Immunity ("The King Can Do No Wrong") -> Constitutional Torts in India',
            paragraphs: [
              '<ul>' +
              '<li><strong>Origin & Statutory Hook:</strong> Feudal maxim <em>Rex non potest peccare</em> (King couldn\'t commit wrong or be sued; abolished in UK via 1947 Act). In India, <strong>Article 300(1)</strong> links state liability to East India Company liability (Sec 65 GOI Act 1858).</li>' +
              '<li><strong>Sovereign vs. Non-Sovereign Test (P. & O. Steam Navigation, 1861):</strong> CJ Peacock distinguished <em>Sovereign functions</em> (war, treaties — historically immune) vs. <em>Non-sovereign/commercial</em> (railways, workshops — State liable).</li>' +
              '<li><strong>Judicial Shift & Collapse of Distinction:</strong> <em>Vidhyawati (1962)</em> held State liable for jeep negligence; <em>Kasturi Lal (1965)</em> temporarily shielded police gold theft as a sovereign duty (heavily criticized); finally <em>N. Nagendra Rao (1994)</em> restricted sovereign immunity solely to core defence, war, foreign policy & public order—welfare/regulatory torts carry full liability.</li>' +
              '<li><strong>Constitutional Torts (Articles 32/226 & 21):</strong> Sovereign immunity is a private-law defence with <strong>ZERO application</strong> when Fundamental Rights (Article 21: custodial death, illegal arrest, custodial rape) are violated; Courts grant public-law monetary compensation directly.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Defamation: 3 Elements, Libel vs. Slander, Defences & Sec 499–500 IPC',
            paragraphs: [
              '<ul>' +
              '<li><strong>Definition & 3 Essentials:</strong> Publication of a false unprivileged statement lowering reputation in estimation of right-thinking members (<em>Sim v. Stretch</em>): (1) Defamatory, (2) Refers to plaintiff (intention doesn\'t save publisher: <em>Hulton</em>), (3) Published to at least one 3rd person. <strong>Innuendo:</strong> facially innocent statement carrying hidden defamatory sting from extrinsic facts (<em>Cassidy</em>).</li>' +
              '<li><strong>Libel vs. Slander:</strong> <em>Libel</em> = permanent/visual (print, statue, video, online post) -> actionable <em>per se</em>. <em>Slander</em> = spoken/transitory -> UK requires special monetary damage EXCEPT <strong>4 exceptions</strong> (imputing imprisonable crime [<em>Webb</em>], contagious disease, female unchastity [1891 Act], professional incompetence).</li>' +
              '<li><strong>Indian Law (Dual Civil + Criminal):</strong> Civil High Courts generally treat BOTH libel and slander as actionable <em>per se</em> (<em>Hirabai v. Dinshaw</em>). Criminally, <strong>Sec 499 IPC</strong> treats spoken and written identically (10 exceptions like truth for public good, fair comment, good faith requiring due care — <em>Chaman Lal</em>), punished under <strong>Sec 500</strong> (up to 2 yrs prison/fine). Constitutional validity upheld in <em>Subramanian Swamy</em> (Art. 21 dignity limits Art. 19(1)(a) under Art. 19(2)).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Vidhyawati (1962) vs. Kasturi Lal (1965) vs. N. Nagendra Rao (1994):</strong> Jeep returning from workshop killed pedestrian -> State liable (<em>Vidhyawati</em>); police stole seized gold -> immune (<em>Kasturi Lal</em>); seized fertilizers left to rot -> <em>Kasturi</em> restricted, State liable in welfare/supply functions (<em>Nagendra Rao</em>).</li>' +
              '<li><strong>Rudul Sah (1983), Saheli (1990), Nilabati Behera (1993) & Chandrima Das (2000) — Constitutional Torts:</strong> 14 yrs post-acquittal jail (<em>Rudul Sah</em>), 9-yr boy killed by police (<em>Saheli</em> ₹75k), police custodial death (<em>Nilabati</em>), Bangladeshi woman raped at Howrah Yatri Niwas (<em>Chandrima</em> ₹10L) -> Sovereign immunity strictly barred under Art. 21/32!</li>' +
              '<li><strong>Monson v. Tussauds (1894) & D.P. Choudhary v. Manjulata (1997):</strong> Wax statue near Chamber of Horrors = permanent libel (<em>Monson</em>); false paper report saying 17-yr girl eloped = libel <em>per se</em>, ₹10k general damages without proving money loss (<em>Manjulata</em>).</li>' +
              '<li><strong>Hulton & Co. v. Jones (1910) & Cassidy v. Daily Mirror (1929):</strong> Fiction article mentioning real barrister\'s name "Artemus Jones" -> liable regardless of lack of intent (<em>Hulton</em>); photo caption announcing Mr. Corrigan\'s engagement harmed lawful wife Mrs. Cassidy via extrinsic-fact innuendo (<em>Cassidy</em>).</li>' +
              '<li><strong>Chaman Lal (1970) & Subramanian Swamy v. UOI (2016):</strong> Good faith requires due care/inquiry (<em>Chaman Lal</em>); criminal defamation under Sec 499/500 IPC upheld as valid protection of Art. 21 reputation (<em>Subramanian Swamy</em>).</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Sovereign Immunity dead under Art. 21 (Rudul/Nilabati/Chandrima); Defamation = Defamatory + Reference (Hulton) + Published + Innuendo (Cassidy); India treats Libel/Slander under Art 21 & Sec 499/500 (Swamy).'
      }
    },
    {
      id: 't-cs-12',
      qNum: 'Topic 12',
      marks: 10,
      question: 'Extinguishment / Discharge of Liability (6 Modes & Actio Personalis) + Judicial & Extra-Judicial Remedies',
      flairs: [
        { type: 'repeat', label: '📌 Syllabus Topic 12 • Discharge & Remedies' },
        { type: 'yield', label: '⚖️ Concepts + Case Laws' },
      ],
      answer: {
        statutoryFramework: 'Actio personalis moritur cum persona • Sec 306 Indian Succession Act, 1925 • Fatal Accidents & Legal Representatives Suits Acts, 1855 • Sec 166 MV Act, 1988 • Limitation Act, 1963 • Sec 11 CPC • Specific Relief Act, 1963 & Order 39 CPC.',
        sections: [
          {
            heading: '1. Six Modes of Extinguishment / Discharge of Liability',
            paragraphs: [
              '<ul>' +
              '<li><strong>1. Death of Party (Actio Personalis Moritur Cum Persona):</strong> Old feudal maxim meant personal actions died with either party—Winfield criticized it as making it cheaper to kill than injure. <strong>Modern Indian Exceptions:</strong> Purely personal torts (defamation, assault, emotional pain) STILL die (<em>Nurani Jamal</em>), while property loss, estate medical expenses (Sec 306 Indian Succession Act, <em>Prabhakara Shetty</em>), 1-year pre-death estate suits (Legal Representatives\' Suits Act), and fatal death dependency claims (Fatal Accidents Act 1855; Sec 166 Motor Vehicles Act — standardized in <em>Sarla Verma 2009</em>) ALL SURVIVE!</li>' +
              '<li><strong>2. Accord & Satisfaction:</strong> Victim agrees (<em>Accord</em>) to accept money/consideration AND defendant performs/pays it (<em>Satisfaction</em> -> extinguishes tort; unperformed accord alone doesn\'t bar suit: <em>British Russian Gazette</em>).</li>' +
              '<li><strong>3. Release & 4. Waiver (Election):</strong> <em>Release</em> = formal surrender of right by deed/contract (releasing one joint tortfeasor releases all: <em>Cocke v. Jennor</em>). <em>Waiver</em> = choosing an alternative remedy like quasi-contract/money had and received (<em>United Australia v. Barclays Bank</em>).</li>' +
              '<li><strong>5. Law of Limitation (Procedural vs. Substantive):</strong> Limitation Act 1963 fixes time limits (e.g., 1 yr defamation, 3 yrs trespass). Unlike Accord/Release/Judgment which destroy the substantive right, Limitation only bars the <em>remedy</em>.</li>' +
              '<li><strong>6. Res Judicata / Judgment Recovered (Sec 11 CPC):</strong> Claim merges into final judgment (<em>transit in rem judicatam</em>); plaintiff cannot sue again for newly surfaced harm from the same injury (<em>Fitter v. Veal</em>). (Plus <em>Statutory Authority</em> immunity: <em>Vaughan</em>).</li>' +
              '</ul>'
            ]
          },
          {
            heading: '2. Judicial Remedies & Extra-Judicial Self-Help Remedies',
            paragraphs: [
              '<ul>' +
              '<li><strong>Judicial — 4 Heads of Damages:</strong> (1) <em>Nominal</em> (legal right violated with zero loss — <em>Ashby</em>), (2) <em>Contemptuous</em> (technical win, unmeritorious conduct — e.g. ₹1), (3) <em>Compensatory/Substantial</em> (<em>restitutio in integrum</em>), (4) <em>Exemplary/Punitive</em> (oppressive state action — <em>Bhim Singh</em>, <em>Rookes v. Barnard</em>).</li>' +
              '<li><strong>Judicial — 3 Injunctions + Restitution:</strong> <em>Temporary</em> (Order 39 CPC: needs <em>prima facie</em> case, balance of convenience, irreparable injury), <em>Perpetual</em> (Sec 38 SRA final decree), <em>Mandatory</em> (Sec 39 SRA compel demolition/undoing wrong); plus Specific Restitution of wrongfully taken property.</li>' +
              '<li><strong>5 Extra-Judicial Self-Help Remedies (Strictly reasonable/proportionate force, no breach of peace):</strong> (1) <em>Expulsion of Trespasser</em> (request to leave first, gentle hands <em>molliter manus imposuit</em>), (2) <em>Recaption of Goods</em> (peaceable retaking), (3) <em>Abatement of Nuisance</em> (cutting encroaching tree branches from own side without notice — <em>Lemmon v. Webb</em>), (4) <em>Distress Damage Feasant</em> (impound stray cattle/objects <em>strictly while doing damage on land</em>), (5) <em>Private Defence</em>.</li>' +
              '</ul>'
            ]
          },
          {
            heading: '3. Landmark Case Laws (Facts & Held)',
            paragraphs: [
              '<ul>' +
              '<li><strong>Prabhakara Shetty v. Gowri (1981) vs. Nurani Jamal v. Natha Ram (1980):</strong> Accident claimant died mid-trial -> personal pain claim died, but medical/estate loss survived to heirs (<em>Shetty</em>). Defamation defendant died mid-trial -> entire personal defamation suit abated (<em>Jamal</em>).</li>' +
              '<li><strong>Fitter v. Veal (1701) & Bird v. Randall (1762):</strong> Battery victim won £11, later needed skull surgery and sued again -> barred by Res Judicata single-recovery rule (<em>Fitter</em>). Master recovered full contract penalty from employee, then sued competitor in tort -> extinguished by prior full satisfaction (<em>Bird</em>).</li>' +
              '<li><strong>Lemmon v. Webb (1895) — Abatement of Nuisance:</strong> <em>Facts:</em> Neighbour\'s oak branches hung over plaintiff\'s land; plaintiff trimmed them from his own side without notice or entry. <em>Held:</em> Lawful self-help abatement of nuisance.</li>' +
              '<li><strong>Bird v. Holbrook (1828) vs. R. v. Hussey (1924) — Self-Defence Limits:</strong> Unannounced deadly spring-gun shooting innocent tulip-garden trespasser -> landowner liable (<em>Bird</em>); firing to repel armed men breaking into dwelling house -> reasonable defence allowed (<em>Hussey</em>).</li>' +
              '</ul>'
            ]
          }
        ],
        conclusion: 'Revision Anchor: Actio personalis dies for defamation (Jamal) but estate/MACT claims survive (Shetty/Sec 166); Res Judicata = Fitter v. Veal; Self-help = Lemmon abatement yes, Bird lethal spring-gun NO.'
      }
    }
  ]
};
