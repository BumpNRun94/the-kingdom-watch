// One short lesson for each archive history fact, plus a keyword-based lesson
// builder for live facts from Christian History Institute and American Minute.

const churchLessons = {
  "The Didache": "God's people need clear teaching and faithful practice in every age.",
  "Ignatius of Antioch": "A faithful pastor loves Christ's church and holds fast to the truth about Him.",
  "Polycarp of Smyrna": "Faithfulness to Christ is worth more than safety, and it strengthens others.",
  "Justin Martyr describes Sunday worship": "Weekly worship rooted in Scripture, prayer, and the Lord's Supper has deep roots.",
  "The Muratorian Fragment": "God guided His church to recognize the books that belong in the New Testament.",
  "Tertullian of Carthage": "Courage in suffering can plant seeds that outlive the sufferer.",
  "Origen's biblical scholarship": "Careful study of Scripture can serve the church, even when a teacher later needs correction.",
  "Cyprian and the plague": "True doctrine shows itself in practical mercy to the sick and the poor.",
  "Council of Nicaea": "The church must confess clearly who Jesus Christ is.",
  "Athanasius against Arianism": "Standing for the truth may cost much, but God preserves His church.",
  "Council of Constantinople": "The Holy Spirit is fully God and worthy of our worship.",
  "Jerome and the Latin Vulgate": "Giving Scripture to ordinary people in their own language is a great work.",
  "Augustine's conversion": "God's grace can turn a restless seeker into a faithful teacher of the church.",
  "John Chrysostom in Constantinople": "Biblical preaching must speak plainly against sin and care for the poor.",
  "Council of Ephesus": "Because Jesus is truly God and truly man, His one person must never be divided.",
  "Patrick's mission to Ireland": "Love for former enemies is one of the strongest signs of gospel grace.",
  "Council of Chalcedon": "Jesus Christ is one person with two natures, fully God and fully man.",
  "Benedict of Nursia": "Prayer, work, study, and hospitality can shape a stable Christian community.",
  "Gregory the Great": "Humble leadership serves the needy and prepares the church for mission.",
  "Synod of Whitby": "Church unity requires patience, but it must be built on truth and right order.",
  "John of Damascus defends icons": "God became visible in Christ, yet worship belongs to God alone.",
  "Boniface, Apostle to the Germans": "Faithful missionary work may cost life itself, but the gospel bears lasting fruit.",
  "The East-West Schism": "Division in the church is a warning to guard unity without compromising truth.",
  "Anselm becomes Archbishop of Canterbury": "Faith seeks understanding because God's truth can be studied with care.",
  "The Waldensians": "The gospel calls every believer to simplicity, mercy, and obedience to Scripture.",
  "Francis of Assisi": "Joyful repentance and care for the poor can renew the church's witness.",
  "Fourth Lateran Council": "The church must keep the Lord's Supper pure and never add human ceremonies to God's Word.",
  "Thomas Aquinas": "Careful study can serve the church, but all learning must bow before the glory of God.",
  "John Wycliffe and the English Bible": "Putting the Bible in the language of the people helps the gospel spread.",
  "Jan Hus at Constance": "It is better to obey God than to please powerful men.",
  "The Gutenberg Bible": "The printing of Scripture shows how God uses new tools to spread His Word.",
  "Erasmus publishes the Greek New Testament": "Returning to the original languages helps the church read Scripture more faithfully."
};

const americaLessons = {
  "The Mayflower Compact": "A people who fear God should bind themselves to just laws and the common good.",
  "Roger Williams founds Providence": "Religious liberty protects conscience and allows peaceful life with those who differ.",
  "Fundamental Orders of Connecticut": "Government should rest on written law, consent, and the good of the whole community.",
  "The Old Deluder Satan Act": "Educating children in Scripture is a defense against error and unbelief.",
  "Pennsylvania's Frame of Government": "Peace among different faiths grows when rulers protect liberty for all.",
  "The Salem Witch Trials": "Fear and rumor can corrupt justice, and courts and churches must repent when they do wrong.",
  "Georgia is founded": "High ideals can be compromised, so a nation must keep learning to honor God's image in every person.",
  "The Albany Congress": "Planning and cooperation are wise when they seek justice and the good of neighbors.",
  "The Stamp Act": "Taxation and law should rest on consent, or free people will rightly resist.",
  "The Boston Massacre": "Even in anger, the rule of law must be upheld for the guilty and the accused alike.",
  "The Boston Tea Party": "Unjust laws provoke strong resistance, and rulers should listen before conflict grows.",
  "The First Continental Congress": "A united people can defend their liberties better than divided colonies.",
  "Lexington and Concord": "Defending liberty may require courage and sacrifice, but it must serve a just cause.",
  "Washington named commander": "Trustworthy leaders serve for duty, not for pay or praise.",
  "Thomas Paine's Common Sense": "Plain writing can shape public opinion and move a nation.",
  "The Declaration of Independence": "Human rights come from the Creator, not from the state.",
  "The Battle of Trenton": "Hard seasons call for faithful risk and renewed hope.",
  "The Battle of Saratoga": "Victories won by perseverance can change the course of a war.",
  "The Articles of Confederation": "Weak government cannot protect justice or pay its debts; good order needs real authority.",
  "Yorktown": "Perseverance and faithful allies can bring a long struggle to a just end.",
  "The Treaty of Paris": "The end of war brings new duties, and might must never ignore justice.",
  "Virginia Statute for Religious Freedom": "Religious freedom protects every conscience from the power of the state.",
  "The Constitutional Convention": "Good government needs checks and balances, yet compromise with evil leaves lasting wounds.",
  "The Federalist Papers": "Liberty is best protected by clear laws, separated powers, and public argument.",
  "Washington's inauguration": "Willingness to give up power is a mark of true public service.",
  "The Bill of Rights": "The state must not control speech, worship, or the press.",
  "Eli Whitney's cotton gin": "Technology is not neutral; it can strengthen great evils when people ignore justice.",
  "The Louisiana Purchase": "Growth brings opportunity, but it also brings duties to the peoples already on the land.",
  "Lewis and Clark expedition": "Exploration can open new paths, but its success often depends on those who know the land.",
  "The slave trade ban": "Banning a great evil is a step forward, but a nation must keep working until slavery is fully ended.",
  "The Star-Spangled Banner": "Words written in danger can give a people courage and memory.",
  "McCulloch v. Maryland": "Strong national authority can be lawful, but federal power must still be limited and checked.",
  "The Missouri Compromise": "Political compromises can keep peace for a time, but they cannot make a grave wrong right."
};

const LIVE_LESSON_RULES = [
  {
    re: /\b(martyr|executed|put to death|burned at the stake|killed for|beheaded|stoned)\b/i,
    lesson: "Faithfulness to Christ is worth more than earthly safety."
  },
  {
    re: /\b(missionar(?:y|ies)|mission to|sent to preach|pioneer missionary)\b/i,
    lesson: "Christ sends His people to the nations, and faithful witness can outlive the one who bears it."
  },
  {
    re: /\b(council|creed|confession|heresy|heretic|aryan(?:ism)?|trinity|two natures|hypostatic|orthodox)\b/i,
    lesson: "The church must guard and confess the truth once delivered to the saints."
  },
  {
    re: /\b(bible|scripture|translation|translated|manuscript|gospel of|psalter|new testament|old testament|verses?)\b/i,
    lesson: "God preserves His Word and uses faithful work to put it in the hands of His people."
  },
  {
    re: /\b(revival|awakening|reformation|repentance|renewal|reformed|protestant)\b/i,
    lesson: "True renewal begins when God's Word is preached and people turn to Him."
  },
  {
    re: /\b(slavery|slave|abolition|emancipat)/i,
    lesson: "Every person bears God's image, so slavery is a grave evil that must be ended."
  },
  {
    re: /\b(religious liberty|liberty of conscience|freedom of religion|toleration|establishment of religion|soul liberty)\b/i,
    lesson: "Christ alone is Lord of the conscience, and religious liberty is a gift to guard."
  },
  {
    re: /\b(school|college|university|educat|teach|teacher|literacy|academy)\b/i,
    lesson: "Teaching the young in God's truth is a work of lasting mercy."
  },
  {
    re: /\b(declaration of independence|constitution|congress|parliament|president|supreme court|court|tax|vote|election|legislature|governor)\b/i,
    lesson: "Government is God's servant for order and justice, and it must answer to Him."
  },
  {
    re: /\b(war|battle|army|troops|soldiers|treaty|revolution|independence|militia|navy)\b/i,
    lesson: "God rules over nations, and He calls rulers and peoples to seek justice and peace."
  },
  {
    re: /\b(church|worship|congregation|pastor|minister|bapti[sz]|lord's supper|eucharist|monastery|cathedral)\b/i,
    lesson: "The church is gathered by the Word of God and must worship Him rightly."
  },
  {
    re: /\b(prayer|prayed|praying|intercession)\b/i,
    lesson: "Prayer is the believer's daily refuge and the church's true power."
  },
  {
    re: /\b(publish|printed|printing|press|newspaper|book|wrote|written|letter)\b/i,
    lesson: "Written truth can reach beyond one life and shape generations."
  }
];

const FALLBACK_LESSON = {
  church: "God is faithful in every generation, and His church must learn from both courage and error.",
  america: "God rules over history, and a faithful people must remember both His mercies and their own failings."
};

export function liveLesson(text, kind = "church") {
  const source = String(text ?? "");
  for (const rule of LIVE_LESSON_RULES) {
    if (rule.re.test(source)) return rule.lesson;
  }
  return FALLBACK_LESSON[kind] || FALLBACK_LESSON.church;
}

export function archiveLesson(kind, title, text = "") {
  const table = kind === "america" ? americaLessons : churchLessons;
  return table[title] || liveLesson(`${title} ${text}`, kind);
}

export function lessonTable(kind) {
  return kind === "america" ? americaLessons : churchLessons;
}
