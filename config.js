// =====================================================================
//  CHICAGO ROLEPLAY - FACTION RULES OF ENGAGEMENT
//  Edit everything on the page here. Save, then refresh the page.
// =====================================================================
//
//  HOW IT WORKS
//  - Each section in "sections" is one big card on the page (01, 02, 03...).
//    Add, remove or move a section and the numbers and "Jump to" menu update by themselves.
//  - A section has a "title", optional "content" and optional "subsections".
//  - A subsection has a "title", an optional "badge" (small tag next to the title) and "content".
//
//  WHAT CAN GO IN "content" (in any order):
//    "Some text"                                   -> a paragraph
//    { rules: ["Rule one", "Rule two"] }           -> a list of rules
//    { rules: [{ text: "Rule", sub: ["a", "b"] }] } -> a rule with smaller points under it
//    { note: "Example:", text: "..." }             -> a grey box with a label (text can be a list of paragraphs)
//    { note: "Restriction", text: "...", warn: true } -> a highlighted warning box
//    { jumpLinks: true }                           -> buttons that jump to this section's subsections
//    { badges: ["24-hour deadline"] }              -> small tags
//
//  TEXT TIPS
//  - Put **double stars** around words to make them bold.
//  - Links: [text to show](https://example.com)
//  - Every piece of text needs "quotes" around it and a comma after it.
//    If your text has a " inside it, write it as \"  (example: "Using \"he killed my friend\" as a reason")
// =====================================================================

window.ROE = {
  // ----- Background -----
  // The banner, blurred so you can't really tell what it is. Leave "" for plain black.
  backgroundImage: "banner.jpg",
  backgroundVideo: "",      // or put an .mp4 here (next to index.html) to use a video instead
  backgroundBlur: 22,       // how blurry: 0 = sharp, 20 = soft, 40 = very blurry
  backgroundDarkness: 0.6,  // how dark: 0 = full brightness, 0.6 = dim, 0.9 = almost black
  snow: true,               // slow falling snow: true or false

  // ----- Top of the page -----
  pageTitle: "Chicago Roleplay | Faction Rules of Engagement",
  kicker: "CHICAGO ROLEPLAY · FACTIONS",
  title: "Rules of Engagement",
  tagline: "New Generation · Season 1",
  subtitle: "Every faction member is expected to know these rules. \"I didn't know\" won't be accepted.",

  // Small facts under the title. The number of sections is added automatically.
  stats: [
    { value: "24h", label: "Attack Cooldown" },
    { value: "4", label: "Max Attackers" },
    { value: "24h", label: "Report Window" },
  ],

  // ----- Bottom of the page -----
  footerNote: "Chicago Roleplay · Faction Management has final say on anything not covered here.",
  footerLinks: [
    { label: "Server Guidelines", url: "https://pxckdev.github.io/chicago-server-guidelines/" },
  ],

  // ----- The rules -----
  sections: [
    {
      title: "Faction Attacks",
      content: [
        "Faction Attacks are when an attacking faction creates a hostile environment towards another faction. When accepted into a weapon scheme, this is only done with firearms unless stated otherwise. Attacks must always escalate realistically and organically, under all circumstances.",
        "There are four attack types, with **two separate cooldowns**:",
        { jumpLinks: true },
      ],
      subsections: [
        {
          title: "Deathmatching Attacks",
          badge: "24-hour cooldown",
          content: [
            "Faction attacks committed strictly by shooting a firearm, whether in the air, on the set turf or towards a person.",
            {
              rules: [
                "If there are **4 or more** users on a set faction's turf, you may commit a deathmatching attack.",
                "There is a **24-hour cooldown** between deathmatching attacks.",
                "**Tier 2 factions or higher** may commit 2 deathmatching attacks per day.",
              ],
            },
          ],
        },
        {
          title: "Robberies",
          badge: "6-hour cooldown",
          content: [
            "A robbery counts as an interaction when a faction member robs another user. The robbery cooldown for your faction is **six hours**. A robbery committed inside a faction's set turf counts as a faction attack (Hostile Environment).",
            "Robberies are supposed to be organic and taken when you have a clear (or at least reasonable) advantage. Robbing without a clear advantage in numbers isn't allowed under the Server Guidelines. **2v1 and 4v2 are acceptable.**",
            {
              note: "Exception",
              text: [
                "If you're in your own turf with a large crowd, or running into a house with an unknown number of people inside, the \"numbers\" rule doesn't apply.",
                "Otherwise, you shouldn't be trying to force a 4v3 or 4v4 robbery.",
              ],
            },
          ],
        },
        {
          title: "Hostile Environment",
          content: [
            "A faction that comes to another faction's turf with the intent to create a hostile environment. Hostile actions include:",
            {
              rules: [
                "Putting a member of the opposing faction in death mode.",
                "Chasing an opposing faction on foot or in a vehicle.",
                "Being verbally hostile, like dissing their set.",
                "Spinning a faction's turf repeatedly (if the faction reacts to it).",
                "Coming to an opposing faction's turf to instigate or provoke them into attacking you (e.g. heavily trooping through the turf of a faction you're beefing with).",
              ],
            },
            "If the defending faction reacts to a hostile environment, it counts as an **attack for the faction that created it**. That faction is then placed under the **12-hour deathmatching attack cooldown**.",
          ],
        },
        {
          title: "Mutual Combat",
          badge: "6+ per faction",
          content: [
            "When two crowded factions (**5 or more** from each) end up in the same area in an interaction that creates a hostile environment and could lead to a shootout. This counts as a faction attack for whichever faction engages first.",
            {
              note: "Examples",
              rules: [
                "Two factions agree to meet at a mall, which could end in a bang-out.",
                "Two factions meet unexpectedly at a gas station, which could result in a bang-out.",
              ],
            },
            "Both factions in a mutual combat shootout are placed under the **12-hour deathmatching attack cooldown**.",
            { note: "Restriction", text: "Mutual combat cannot take place on a set faction's turf.", warn: true },
          ],
        },
      ],
    },
    {
      title: "Attack Regulations",
      content: [
        {
          rules: [
            "Before even considering a shootout, you must **fully develop each character**. This is strictly enforced. Your character needs realistic development towards carrying a firearm, being involved in illegal activity and having a negative interaction with an opposing faction.",
            "You must wait **at least 72 hours (3 days)** after a character is made and/or joins a faction before committing a faction attack. Failing to do so can result in a punishment.",
            "You may bring a maximum of **4 people** on an attack (unless it's on your set turf after it was made hostile, or mutual combat).",
            "You may intentionally kill a maximum of **three** people on a faction attack. If it goes over three unintentionally, the last user gets revived and the attacking faction gets no refunds. This doesn't apply to shootouts (no characters are revived if both sides engaged, armed or not).",
            "Defense within a turf must be realistic and reasonable. Roadblocks, constant patrols of a turf on foot or in a vehicle, and camping on roofs are prohibited and heavily frowned upon by IFM. Any tactic IFM considers unrealistic can result in faction punishment (including Playing To Win and Subpar Roleplay).",
            "If the roleplay is sufficient and the opposing faction hasn't slid back within **120 hours (5 days)**, you can double attack. You may not attack again until 5 calendar days have passed. This only applies to deathmatching attacks, not robberies.",
            "A **Shooter's POV with sound** must be provided if asked. Failing to provide it could lose you the report and get your faction punished. The clip must be recorded with GeForce or AMD software and be **at least 3 minutes** long.",
            "You may not linger on a faction's turf, as it may be considered turf camping. Turf camping is up to Faction Management's discretion.",
            "Faction members not taking part in an attack may not **scout or spin** enemy turf. This applies to defense, backdoor roleplay (unless you're the one lining the victim) and more. Scouting means circling an opposing turf, or your own, just to gather information for your faction. It's prohibited on foot and in vehicles.",
            "You may not attack a faction on **probation** in any way. A probationary faction shouldn't be involved in gunplay until their probation ends (including set-ups and lines), unless they bring it on themselves (e.g. disrespecting the dead).",
            "**Fist fights** aren't an attack once you're out of probation. After a faction is tiered or out of probation, fights only count as an interaction. During probation, any fight where one faction outnumbers the other counts as an attack (brawls, jumping).",
            "If you're not in a faction, you can't take part in a faction attack unless you're in the Illegal Civilian Scheme. Civilians may only engage with sufficient evidence from backdoor roleplay.",
            "Anyone wearing a mask, whether on an opposing faction's turf or in public, is liable to be attacked regardless of the mask.",
            "Committing a faction attack from **electric vehicles or motorcycles is strictly forbidden**, including mopeds and any form of motorcycle.",
            "You must stay in the server for **30 minutes** after starting an attack. The same applies to defense.",
            "You may not commit a faction attack from any vehicle that isn't a faction vehicle from the dealership, including Platinum and third-party dealerships. 1-of-1 Platinum vehicles are automatically exempt from faction attacks.",
          ],
        },
      ],
    },
    {
      title: "Bullying and Courtesy",
      content: [
        "These rules encourage factions below Tier 1 to build roleplay around the server, and stop established factions from getting around courtesy rules and \"bullying\" non-tiered factions.",
        {
          rules: [
            "**Tier 2 loot** may only be used against factions that are Tier 1 or higher on an attack.",
            "**Tier 1.5 weapons** are limited to 2 against non-tiered factions.",
            "Breaking this rule is grounds for faction discipline, with or without a report.",
          ],
        },
        "Unofficial and official factions should focus on bringing **roleplay** to the server before becoming eligible for Tier 1. There should be a level of respect and/or fear for factions that have reached Tier 2. Realistically, a group isn't going to see a post with 6 rifles and be completely fearless; they understand their own limits. Before becoming tiered, you should at least roleplay around the fact that these sets are more established than yours. This keeps things fair for both new and experienced factions in the scheme.",
      ],
    },
    {
      title: "Pinpointing and Escalation",
      content: [
        {
          rules: [
            "**Pinpointing** is gathering information on a faction or individual to later commit an attack. It's done only through in-character knowledge: locations (known hang-out spots, apartments, etc.), vehicles, outfits and individuals. If a faction has IC knowledge that a faction or its notable members are in any of these, they are liable to be attacked.",
            "**Poor escalation:** any roleplay that wasn't built up properly or given a sufficient reason for a faction attack can lead to a punishment.",
            "**Nametags** can be a form of pinpointing, including while masked. If you have the \"Masked Identity\" skill, the nametag is hidden and not roleplayed.",
            "Without at least **five negative interactions** between the factions (actual interactions, arguments don't count), you may not engage in a shootout with a rival faction. This is voided if gunplay has already happened.",
            "If you catch a faction member on a set faction's turf, alone or not, who fits a faction member's description (masked up, etc.) and they avoid roleplay with you (playing to win), you have full authority to kill the player.",
          ],
        },
        {
          note: "Example",
          text: "A faction sees Noted Member 1 and 2 run into an apartment. They may now run inside that apartment without further pinpointing, because the location is known to the faction.",
        },
      ],
    },
    {
      title: "Additional Rules",
      content: [
        {
          rules: [
            "As a faction member, you may only roleplay injuries **if you get shot and don't enter the death script**. If you enter the death script while being shot, you must **Character Kill**. This also applies to tripping, car accidents, etc. If you enter the death script because of a server-side issue (falling through the map out of combat, invisible collisions), it's up to admin discretion.",
            {
              text: "**Backdoor Roleplay:** all revenge, conflict or hostile actions must be based on developed, realistic and meaningful in-character reasoning, with ongoing RP and IC development leading up to them. Thin or one-line reasons (like \"he killed my best friend\") without proper IC investigation, roleplay progression or evidence of a connection count as Backdoor RP and are subject to admin action. The member committing a backdoor or line doesn't count towards the 4-user attack limit (unless they shoot or use a weapon).",
              callout: {
                note: "Example of acceptable Backdoor Roleplay",
                text: "Your character's brother is killed. You witness the murder, or gather IC clues over time, talk to others, uncover information, and build a revenge storyline with escalating RP and faction development.",
              },
            },
            "You may bring a maximum of **12 people per faction** to a brawl (including allies).",
            "At public gatherings advertised in the server (parties, get-togethers), factions may not shoot, beef or cause drama. Take it somewhere else.",
            "Multiple members being banned for malicious activity, third-party modifications or any offense can be judged as poor representation of faction roleplay. The final judgement is always up to Faction Management.",
            "Anything IFM considers a poor representation of faction roleplay could lead to a punishment.",
            "No gang or faction can be formed until it has applied to become a faction. A faction may start developing and take part in faction activity once it has a thread.",
            "Faction members may not enter local OOC or act out of character without justification. Faction Management will punish you or your faction if you go into local OOC because you can't take an L. You can report members who do this. Let the situation play out and ask questions later; don't disrupt the flow of roleplay.",
            "You may not take someone's **inventory items** after knocking them out, only things like shoes and clothes. Everything must be roleplayed with /me and /do.",
            "Kidnapping is part of robbing: you can kidnap and rob, but you may not kidnap and kill (including torture roleplay).",
            "If you're outnumbered while being circled or cornered, you must value your life and show fear, even if you have a firearm.",
            "**F-Chat** is only for OOC announcements from high council or faction leadership. Any IC use or metagaming **will** result in a faction strike.",
            "**Water evading:** factions may not use water to escape from police or a set faction.",
            "**Cop baiting:** factions may not bait or distract police to avoid jail time, as it abuses server limits (punishment depends on severity).",
            "Depending on severity, a faction will get a strike or face closure if members are repeatedly seen provoking others in a greenzone.",
            "Factions may be punished for **Playing To Win / Avoiding Roleplay** at Faction Management's discretion.",
            "Any firearm whose serial wasn't registered with Faction Management can result in a ban and/or strike.",
            "**Player Kills (PKs)** are only for users **level 7 and under** who haven't provoked or disrespected the faction that killed them. If a faction attacks a member under level 7 who provoked or disrespected them, that member is Character Killed.",
            "A PK means being able to keep roleplaying after reaching the death script. PKs promote roleplay and protect players who are new and under level 7. A player who PKs isn't removed from the storyline; their character roleplays surviving the gunshot wounds. If a user under level 7 provokes or commits a faction attack, they lose the ability to PK and are forced into a Character Kill.",
            "NPC stores on a faction's turf (clothing stores, barbershops, gas stations, etc.) are **not** greenzones under ROE. Attacks can happen inside or outside them. Player-owned businesses (like Harlow's Chicken) are still greenzones; this only applies to NPC stores. Show basic courtesy to people actually changing clothes; don't shoot everyone in a clothing store. Faction Management has the final say on this rule.",
            "If you use extra bullets for your firearm, you're limited to **1 extra clip of however much that gun holds per player** during a shootout or any engagement, no matter how many bullets are reloaded.",
            "You may shoot if you're in **imminent danger** (gun pulled, vehicle ramming, being aimed at). This won't count as an attack for either side, at discretion.",
            "Firing a weapon anywhere in the server automatically puts you on a universal **Player Cooldown**: you must wait **6 hours** before taking part in another shootout, unless you're on defense.",
          ],
        },
      ],
      subsections: [
        {
          title: "Character Kill Requirements",
          badge: "By level",
          content: [
            "These are the CK requirements for each character type:",
            {
              rules: [
                "**Factions:** level 7 or higher.",
                "**Illegal Civilians:** level 10 or higher.",
                "**Civilians:** level 12 or higher.",
                "**Juvenile:** level 7 or higher.",
              ],
            },
          ],
        },
      ],
    },
    {
      title: "Report Regulations",
      content: [
        { badges: ["24-hour deadline"] },
        {
          rules: [
            "Faction reports must be made **within 24 hours** of the incident.",
            "Reporting for revenge because a situation didn't go your way is forbidden.",
            "If you have an open report on another faction, you may not take part in any negative interactions with that faction until the verdict has been decided and posted (this goes both ways).",
            "Public bashing and/or OOC toxicity towards a faction's roleplay could result in a punishment. Make a report or leave it alone, and show the faction common courtesy.",
            "Factions may be prohibited from selling guns or drugs while an active faction report is open.",
          ],
        },
      ],
    },
    {
      title: "Weapon Trading and Refill Guidelines",
      content: [
        {
          rules: [
            "Any abuse of the refill, trading or robbery systems will result in an **instant de-tier** or punishment at discretion.",
            "Weapons can only be traded or bought after reaching **Official** status. Official factions may sell **one gun per week**, and every sale must be logged with Faction Management immediately. **Tier 1.5** factions may make sales 2 times a week, and **Tier 2** factions 3 times a week.",
            "All traded, bought or sold weapons **count towards your overall limit**. Every action involving a firearm must be logged in your own Discord and with a Faction Management member, including sales, trades and losses (losses can be logged in a lost-firearm channel).",
            "Every gun gained from a refill must also be logged in your Discord, in its own channel in your faction Discord.",
            "Going inactive between refills and only coming back when firearms are handed out again is grounds for faction discipline. Your faction holds a slot in the scheme for a reason, and it's not only to roleplay with weapons. Faction Management knows about these tactics. If you're caught disappearing when you lose your weapons, you'll be punished.",
          ],
        },
      ],
    },
  ],
};
