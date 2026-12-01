// ============================================================
//  EDIT QUESTIONS HERE. Wording and options can change anytime.
//  Avoid adding/removing cards once people start submitting.
// ============================================================

window.EVENT = {
  brand: "SOFTER NYC × DFOS",
  date: "Dec 1 · DFOS HQ",
  introTitle: "A field guide to putting work into the world.",
  introText: [
    "Think of a recent project you put out: a show, a zine, an album, an event, anything.",
    "Three parts: making it, releasing it, what lasts. Tap all that apply, then write your tips.",
    "Your tips become a field guide in SOFTER's space, so make it good! They also help us build a new DFOS around releases."
  ],
  introNote: "",
  spaceLink: "https://softer.dfos.com"
};

window.CARDS = [
  {
    key: "before",
    label: "Making it",
    share: "Tell your group what you made, who helped, and your making tips.",
    choices: [
      { q: "What did you make?",
        options: ["An artwork or art project", "A show or exhibition", "Film, video or photography", "Design, fashion or objects", "Music or a podcast", "A book, zine or print", "Creative tech or digital media", "An event, workshop or course", "Something else"] },
      { q: "Besides the work itself, what else was part of it?",
        options: ["A launch event or party", "Behind-the-scenes or process posts", "Studio visits or open studios", "A zine, booklet or printed extras", "Merch", "A playlist, soundtrack or audio", "A group chat or community", "Workshops or talks", "People I hired (crew, printers, editors)", "Collabs with other artists", "Something else"] }
    ],
    text: "Your making tips: what would you tell someone starting something like this? As many as you like, one per line.",
    nudge: "Skip \"just start\" and \"trust the process\", we've heard that advice. What actually got it made? A deadline trick, a tool, the friend you paid in dinner?"
  },
  {
    key: "during",
    label: "Releasing it",
    share: "Share your release tips, and what got the most response.",
    choices: [
      { q: "What did you sell?",
        options: ["An original, one of a kind", "Limited editions", "Copies or prints", "Digital files or downloads", "Tickets", "Pre-orders", "Merch or extras", "Memberships or patron support", "Behind-the-scenes or early access", "A grant or commission paid for it", "Nothing, it was free", "Something else"] },
      { q: "How did you get the word out?",
        options: ["Social media posts", "Personal invites or DMs", "Group chats", "Newsletter or email", "Friends spreading it", "Flyers or postcards", "Event page (Luma, Partiful)", "Press or write-ups", "Something else"] }
    ],
    text: "Your release tips: what got people to see it, and what got them to support it (show up, share, buy, back it)? As many as you like, one per line.",
    nudge: "Yes, of course you posted it on Instagram. We all do! Give us the juicy part: a launch party in your kitchen, zines left in every café, pre-orders that paid for the print run, a pay-what-you-want table at the door, a shitpost that went weirdly far? And roughly what it brought in, if you're happy to share."
  },
  {
    key: "after",
    label: "What lasts",
    share: "Share your wish. Then pick one tip from your group, from any part, to read to the room.",
    choices: [
      { q: "After it ended, how did you stay in touch with the people who came?",
        options: ["Emailed them or sent a newsletter", "Posted updates on social media", "Kept a group chat going", "Invited them to the next thing", "Shared photos, a recap or the archive", "Wanted to but had no way to reach them", "I didn't", "Something else"] },
      { q: "Where does the work live now?",
        options: ["My website", "Social media", "An online shop or Bandcamp", "In a store, gallery or collection", "In storage, my studio or archive", "A shared drive or my computer", "With the people who have it", "Nowhere, it's gone", "Something else"] }
    ],
    text: "Once it was over, what do you wish could happen with the work, and with the people who came?",
    nudge: "Dream big: a shelf they keep coming back to, a note when the next thing drops, a reunion show, the zine that keeps selling. It doesn't have to exist yet."
  }
];

window.END = {
  title: "Stay in touch",
  text: "Tick a box and we'll reach out.",
  boxes: [
    { id: "directory", label: "Add me to the SOFTER collaborators directory" },
    { id: "project", label: "I have a project coming out next year" },
    { id: "beta", label: "I'd like to try what DFOS is building" }
  ],
  workingOn: "Anything coming out in January or soon after? What and when?",
  thanksTitle: "Thank you.",
  thanksText: "Your tips go into tonight's field guide. Now go find someone and ask them about their thing. Then join SOFTER's space and introduce yourself the same way: \"Ask me about...\""
};
