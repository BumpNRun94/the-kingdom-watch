// Short commentary notes for Robert Murray M’Cheyne’s daily Bible reading plan.
// Each day has two notes from two different public-domain commentators:
// the first Family reading (readings[0]) and the first Private reading (readings[2]).
// The commentators rotate daily: John Gill, Matthew Henry, Jamieson-Fausset-Brown,
// John Trapp, and John Calvin. Excerpts are lightly abridged from their public-domain works.
// Indexed by month (0 = January), day (0 = day 1), then note (0 = Family, 1 = Private).

const mcheyneCommentary = [
  // January
  [
    [
      { reference: "Genesis 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "By the heaven some understand the supreme heaven, the heaven of heavens, the habitation of God, and of the holy angels; and this being made perfect at once, no mention is after made of it, as of the earth." },
      { reference: "Ezra 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "What was the state of the captive Jews in Babylon? It was upon many accounts very deplorable; they were under the power of those that hated them, had nothing they could call their own; they had no temple, no altar; if they sang psalms, their enemies ridiculed them; and yet they had prophets among them." },
    ],
    [
      { reference: "Genesis 2:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "All the host of them--a multitude, a numerous array, usually connected in Scripture with heaven only, but here with the earth also, meaning all that they contain." },
      { reference: "Ezra 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter contains a list of those that went up from Babylon to Jerusalem, of their leaders, their chief men, princes and priests, Ezra 2:1 of the people, described by their families, towns, and cities, and number of persons, Ezra 2:3, of the priests, Levites, and Nethinims, Ezra 2:36, and of those that could not make out their genealogy, people and priests." },
    ],
    [
      { reference: "Genesis 3:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Many instances are given of the subtlety of serpents, in hiding their heads when struck at, rolling themselves up, stopping their ear at the voice of the charmer, putting off their skin, lying in sand of the same colour with them, and biting the feet of horses, and other things of the like kind." },
      { reference: "Ezra 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "God is praised five and twenty times for his mercies; but the conclusion is, \"O give thanks unto the God of heaven,\" &c." },
    ],
    [
      { reference: "Genesis 4:1", author: "John Calvin", work: "Commentaries", text: "Moses now begins to describe the propagation of mankind; in which history it is important to notice that this benediction of God, “Increase and multiply,” was not abolished by sin; and not only so, but that the heart of Adam was divinely confirmed so that he did not shrink with horror from the production of offspring." },
      { reference: "Ezra 4:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The Samaritans, as appears from Ezra 4:2, heard that the children of the captivity—the Jews, who had been in captivity seventy years, and were just come out of it, and still were not quite free, but under the jurisdiction and control of the king of Persia—builded the temple unto the Lord God of Israel." },
    ],
    [
      { reference: "Genesis 5:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Man is not his own maker, therefore he must not be his own master; but the Author of his being must be the director of his motions and the centre of them." },
      { reference: "Ezra 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "For fifteen years the work was completely suspended. These two prophets upbraided them with severe reproaches for their sloth, negligence, and worldly selfishness (Hag 1:4), threatened them with severe judgments if they continued backward, and promised that they would be blessed with great national prosperity if they resumed and prosecuted the work with alacrity and vigor." },
    ],
    [
      { reference: "Genesis 6:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "When men began to multiply. Not good men only, but bad men too; who therefore took them more wives than one, that they might multiply amain. A numerous offspring is no sure sign of God’s special favour." },
      { reference: "Ezra 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here, I. The decree of Cyrus for the building of the temple repeated. To this the Samaritans referred because the Jews pleaded it, and perhaps hoped it would not be found, and then their plea would be over-ruled and a stop put to their work." },
    ],
    [
      { reference: "Genesis 7:1", author: "John Calvin", work: "Commentaries", text: "I have no doubt that Noah was confirmed, as he certainly needed to be, by oracles frequently repeated. Winter, which binds the joy of sky and earth in sharp and rugged frost, has now passed away; and the Lord has chosen the moment for destroying the world, in the very season of spring." },
      { reference: "Ezra 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. Ezra's pedigree. He was one of the sons of Aaron, a priest. Him God chose to be an instrument of good to Israel, that he might put honour upon the priesthood, the glory of which had been much eclipsed by the captivity." },
    ],
    [
      { reference: "Genesis 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And God remembered Noah. He might begin to think that God had forgotten him, having not heard from God for five months together, and not yet seeing how he could possibly escape." },
      { reference: "Ezra 8:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "This is the genealogy of them that went up with me from Babylon--The number given here amounts to 1754." },
    ],
    [
      { reference: "Genesis 9:1", author: "John Calvin", work: "Commentaries", text: "We hence infer with what great fear Noah had been dejected, because God, so often and at such length, proceeds to encourage him." },
      { reference: "Ezra 9:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now when these things were done--The first days after Ezra's arrival in Jerusalem were occupied in executing the different trusts committed to him." },
    ],
    [
      { reference: "Genesis 11:1", author: "John Calvin", work: "Commentaries", text: "Whereas mention had before been made of Babylon in a single word, Moses now more largely explains whence it derived its name." },
      { reference: "Ezra 10:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "When Ezra had prayed, he presented himself as a suppliant (Hithpallel), and opened his cause to God the Judge, appealing to him, that he might determine." },
    ],
    [
      { reference: "Genesis 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now the Lord had said unto Abram, Get thee out of thy country, and from thy kindred, and from thy father's house, unto a land that I will shew thee. This was in Ur of the Chaldees, before he came and dwelt in Charran, as seems from Acts 7:2 and so Aben Ezra interprets it; but Jarchi and others think, that what follows was said to him in Haran, and so the words may be more literally rendered, \"and the Lord said unto Abram\"; after the death of Terah, who died in Haran." },
      { reference: "Nehemiah 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here we are told of Nehemiah's station at the court of Persia: he was in Shushan the palace, or royal city, of the king of Persia, where the court was ordinarily kept (v. 1), and (v. 11) that he was the king's cup-bearer." },
    ],
    [
      { reference: "Genesis 13:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Abram went up out of Egypt into the south--Palestine being a highland country, the entrance from Egypt by its southern boundary is a continual ascent." },
      { reference: "Nehemiah 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the month Nisan, in the twentieth year of Artaxerxes the king. It was still but in the twentieth year of his reign; for though Nisan or March was the first month of the year with the Jews, and from whence the reigns of their kings were dated; yet, with other nations, Tisri or September was the beginning of the reigns of their kings." },
    ],
    [
      { reference: "Genesis 14:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Amraphel king of Shinar, or Babylon, as Onkelos renders it, where Nimrod began his kingdom, Genesis 10:8. This was Nimrod himself, as the Jewish writers generally says; though more likely Ninyas the son of Ninus and Semiramis, and grandson of Nimrod; or rather some petty prince or deputy governor of Shinar, under the king of Babylon." },
      { reference: "Nehemiah 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then Eliashib the high priest rose up. He was first, as fit he should, for example’s sake; ministers must be patterns of piety; they have many eyes upon them, and everything in their practice should be worthy imitation." },
    ],
    [
      { reference: "Genesis 15:1", author: "John Calvin", work: "Commentaries", text: "Certain writers conjecture, that Abram having returned after the deliverance of his nephew, was subjected to some annoyance of which no mention is made by Moses; just as the Lord often humbles his people, lest they should exult in their prosperity; and they further suppose that when Abram had been dejected he was again revived by a new oracle." },
      { reference: "Nehemiah 4:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "When Sanballat heard that we were building the wall (for as yet it was not finished, see Nehemiah 4:6), he was wroth, and took great indignation; inwardly, though outwardly he pretended to treat the work with contempt, as if it never would be accomplished, which yet he feared: and mocked the Jews; as a set of foolish builders, and unable to finish what they had begun." },
    ],
    [
      { reference: "Genesis 16:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the marriage of Abram to Hagar, who was his secondary wife. The maker of this match (would one think it?) was Sarai herself: she said to Abram, I pray thee, go in unto my maid, v. 2." },
      { reference: "Nehemiah 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The poor made loud complaints against the rich for taking advantage of their necessities, and grinding them by usurious exactions." },
    ],
    [
      { reference: "Genesis 17:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "After thirteen years’ absence and silence, for aught we read, Abram began to conclude that Ishmael surely was the promised seed, and all the sons he was likely to have to inherit the land." },
      { reference: "Nehemiah 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Two plots upon Nehemiah we have here an account of, how cunningly they were laid by his enemies and how happily frustrated by God's good providence and his prudence." },
    ],
    [
      { reference: "Genesis 18:1", author: "John Calvin", work: "Commentaries", text: "It is uncertain whether Moses says, that God afterwards appeared again unto Abraham; or whether, reverting to the previous history, he here introduces other circumstances, which he had not before mentioned." },
      { reference: "Nehemiah 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "God saith concerning his church (Isa. lxii. 6), I have set watchmen upon thy walls, O Jerusalem! God's worship is the defence of a place, and his ministers, when they mind their duty, are watchmen on the walls." },
    ],
    [
      { reference: "Genesis 19:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Lot sat in the gate. Not as a judge (as the Hebrews will have it), nor as a merchant; much less as a noveller; but as a good householder, looking for his herds, and as a good housekeeper, looking for guests." },
      { reference: "Nehemiah 8:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "All the people gathered themselves together as one man--The occasion was the celebration of the feast of the seventh month (Neh 7:73)." },
    ],
    [
      { reference: "Genesis 20:1", author: "John Calvin", work: "Commentaries", text: "What Moses related respecting the destruction of Sodom was a digression. He now returns to the continuation of his history, and proceeds to show what happened to Abraham; how he conducted himself, and how the Lord protected him; till the promised seed, the future source of the Church, should be born unto him." },
      { reference: "Nehemiah 9:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now in the twenty and fourth day of this month--that is, on the second day after the close of the feast of tabernacles, which commenced on the fourteenth and terminated on the twenty-second (Lev 23:34-37)." },
    ],
    [
      { reference: "Genesis 21:1", author: "John Calvin", work: "Commentaries", text: "In this chapters not only is the nativity of Isaac related, but because, in his very birth, God has set before us a lively picture of his Church, Moses also gives a particular account of this matter." },
      { reference: "Nehemiah 10:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Now those that sealed were, Nehemiah, the Tirshatha. He is first mentioned, not as a priest, but as a provost; and one that held it an honour to be first in so good a matter; as Caesar never said to his soldiers, Ite, but Venite, Go, but, Come along, I will lead you; and as Abimelech said, What ye have seen me do, make haste and do accordingly." },
    ],
    [
      { reference: "Genesis 22:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And it came to pass after these things. Recorded in the preceding chapter: according to the Talmudists, the following affair was transacted quickly after the weaning of Isaac, when he was about five years old, which is the opinion of some, as Aben Ezra on Genesis 22:4; makes mention of." },
      { reference: "Nehemiah 11:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The people declined dwelling at Jerusalem because a greater strictness of conversation was expected from the inhabitants of Jerusalem than from others, which they were not willing to come up to." },
    ],
    [
      { reference: "Genesis 23:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Sarah was an hundred and seven and twenty years old, &c.--Sarah is the only woman in Scripture whose age, death, and burial are mentioned, probably to do honor to the venerable mother of the Hebrew people." },
      { reference: "Nehemiah 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now these are the priests and the Levites that went up with Zerubbabel the son of Shealtiel, and Jeshua. Who went up from the captivity in Babylon to Jerusalem with them; the one was the prince, the other the high priest, the same with Joshua the high priest, Zechariah 3:1, the names of the priests are given in this and the six following verses: Seraiah, Jeremiah, Ezra." },
    ],
    [
      { reference: "Genesis 24:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Abraham was old, and well stricken in age. Being now one hundred and forty years of age, for as he was an hundred years old when Isaac was born, and Isaac was forty years of age when he married Rebekah, which was at this time, Abraham must be of the age mentioned, see Genesis 21:5; and the Lord had blessed Abraham in all things." },
      { reference: "Nehemiah 13:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "They read in the book of Moses, in Deu 23:3, called by the Rabbis Sepher tochechoth, the book of rebukes, or of instructions, upon conviction." },
    ],
    [
      { reference: "Genesis 25:1", author: "John Calvin", work: "Commentaries", text: "It seems very absurd that Abraham, who is said to have been dead in his own body thirty-eight years before the decease of Sarah, should, after her death, marry another wife. such an act was, certainly, unworthy of his gravity." },
      { reference: "Esther 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now it came to pass in the days of Ahasuerus. Who he was is not easy to say; almost all the kings of Persia are so named by one or another writer. He cannot be the Ahasuerus in Daniel 9:1, he was Astyages, the father of Cyaxares or Darius the Mede." },
    ],
    [
      { reference: "Genesis 26:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. God tried Isaac by his providence. Isaac had been trained up in a believing dependence upon the divine grant of the land of Canaan to him and his heirs; yet now there is a famine in the land, v. 1." },
      { reference: "Esther 2:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "After these things, when the wrath of king Ahasuerus was appeased--On recovering from the violent excitement of his revelry and rage, the king was pierced with poignant regret for the unmerited treatment he had given to his beautiful and dignified queen." },
    ],
    [
      { reference: "Genesis 27:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Solomon calls old age \"the evil day, the years that have no pleasure in them.\" Besides Abraham in the Old Testament, and Nicodemus in the New, I know not whether we read of any old man ever brought home to God." },
      { reference: "Esther 3:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Haman advanced by the prince, and adored thereupon by the people. Ahasuerus had lately laid Esther in his bosom, but she had no such interest in him as to get her friends preferred, or to prevent the preferring of one who she knew was an enemy to her people." },
    ],
    [
      { reference: "Genesis 28:1", author: "John Calvin", work: "Commentaries", text: "It may be asked, whether the reason why Isaac repeats anew the benediction which he had before pronounced, was that the former one had been of no force; whereas, if he was a prophet and interpreter of the will of God, what had once proceeded from his mouth ought to have been firm and perpetual." },
      { reference: "Esther 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here we have an account of the general sorrow that there was among the Jews upon the publishing of Haman's bloody edict against them." },
    ],
    [
      { reference: "Genesis 29:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then Jacob went on his journey. Heb., Lifted up his feet, that is, he went lightly on his long journey. The joy of the Lord was Jacob’s strength: it became as oil; wherewith his soul being suppled, he was made more lithe, nimble, and fit for action." },
      { reference: "Esther 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Esther put on her royal apparel--It was not only natural, but, on such occasions, highly proper and expedient, that the queen should decorate herself in a style becoming her exalted station." },
    ],
    [
      { reference: "Genesis 30:1", author: "John Calvin", work: "Commentaries", text: "Here Moses begins to relate that Jacob was distracted with domestic strifes. But although the Lord was punishing him, because he had been guilty of no light sin in marrying two wives, and especially sisters; yet the chastisement was paternal; and God himself, seeing that he is wont mercifully to pardon his own people, restrained in some degree his hand." },
      { reference: "Esther 6:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The king . . . commanded to bring the book of records of the chronicles--In Eastern courts, there are scribes or officers whose duty it is to keep a journal of every occurrence worthy of notice." },
    ],
    [
      { reference: "Genesis 31:1", author: "John Calvin", work: "Commentaries", text: "Although Jacob ardently desired his own country, and was continually thinking of his return to it; yet his admirable patience appears in this, that he suspends his purpose till a new occasion presents itself." },
      { reference: "Esther 7:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "So the king and Haman came to the banquet. Heb. To drink, for multorum vivere est bibere; of many, to live is to drink, and profane persons have a proverb, Bibere et sudare est vita Cardiaci." },
    ],
    [
      { reference: "Genesis 32:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Jacob went on his way from Gilead towards the land of Canaan, and the angels of God met him; to comfort and help him, to protect and defend him, to keep him in all his ways, that nothing hurt him, Psalms 91:11; these are ministering spirits sent forth by God to minister to his people, the heirs of salvation; and such an one Jacob." },
      { reference: "Esther 8:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "It was but lately that we had Esther and Mordecai in tears and in fears, but fasting and praying; now let us see how to them there arose light in darkness." },
    ],
  ],
  // February
  [
    [
      { reference: "Genesis 33:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Behold, Esau came, and with him four hundred men--Jacob having crossed the ford and ranged his wives and children in order--the dearest last, that they might be the least exposed to danger--awaited the expected interview." },
      { reference: "Esther 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now in the twelfth month, that is, the month Adar, on the thirteenth day of the same, when the king's commandment and his decree drew near to be put in execution (of which see Esther 3:13), even both his commandments and decrees, the one empowering the enemies of the Jews on that day to destroy them, and the other empowering the Jews to act both defensively and offensively against their enemies." },
    ],
    [
      { reference: "Genesis 34:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Dinah is supposed to be at this time about fourteen or fifteen years of age: for that she was but about nine or ten years old is not to be credited, as some compute it." },
      { reference: "Job 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Job was a great and marvellous man, if it be fit to call him by the name of a man, as Chrysostom speaketh of Babylas the martyr." },
    ],
    [
      { reference: "Genesis 35:1", author: "John Calvin", work: "Commentaries", text: "Moses relates that when Jacob had been reduced to the last extremity, God came to his help in the right time, and as at the critical juncture." },
      { reference: "Job 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Again, there was a day when the sons of God came to present themselves before the Lord. Good men, professors of religion, met together by agreement to worship the Lord; the Targum calls them companies of angels, interpreting the words of them, and of their standing before the Lord, as most interpreters do; how long this time of their meeting was from the former cannot be said, probably but a few days, a week or fortnight at most." },
    ],
    [
      { reference: "Genesis 37:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Moses has no more to say of the Edomites, unless as they happen to fall in Israel's way; but now applies himself closely to the story of Jacob's family: These are the generations of Jacob." },
      { reference: "Job 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Job opened his mouth--The Orientals speak seldom, and then sententiously; hence this formula expressing deliberation and gravity (Psa 78:2). Cursed his day--the strict Hebrew word for \"cursing:\" not the same as in Job 1:5. Job cursed his birthday, but not his God." },
    ],
    [
      { reference: "Genesis 38:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And it came to pass at that time, that Judah went down from his brethren. This was before the rape of Dinah, the sale of Joseph, and soon after their return from Mesopotamia. Judah was a green youth of thirteen or fourteen years of age, and left his company, where he might have had better counsel. There is a special tie to perseverance in the communion of saints." },
      { reference: "Job 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Eliphaz excuses the trouble he is now about to give to Job by his discourse (v. 2): \"If we assay a word with thee, offer a word of reproof and counsel, wilt thou be grieved and take it ill?\"" },
    ],
    [
      { reference: "Genesis 39:1", author: "John Calvin", work: "Commentaries", text: "Moses, for the purpose of connecting this narrative with the remaining part of the history, repeats what he had briefly touched upon, that Joseph had been sold to Potiphar the Egyptian: he then subjoins that God was with Joseph, so that he prospered in all things." },
      { reference: "Job 5:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "A very warm dispute being begun between Job and his friends, Eliphaz here makes a fair motion to put the matter to a reference." },
    ],
    [
      { reference: "Genesis 40:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The Hebrews say, Pharaoh found a fly in his cup, and a little gravel in his bread, and therefore imprisoned these two great officers." },
      { reference: "Job 6:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Oh that my grief were throughly weighed! Oh, that instead of censuring my complaints when thou oughtest rather to have sympathized with me, thou wouldst accurately compare my sorrow, and my misfortunes; these latter \"outweigh in the balance\" the former." },
    ],
    [
      { reference: "Genesis 41:1", author: "John Calvin", work: "Commentaries", text: "The Lord exercised his servant not only by a delay of long continuance, but also by another kind of temptation, because he took all human grounds of hope away from him: therefore Moses puts “years of days” for complete and full years." },
      { reference: "Job 7:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Man's appointed time on earth--better, \"a warfare,\" hard conflict with evil (so in Isa 40:2; Dan 10:1)." },
    ],
    [
      { reference: "Genesis 42:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Though Jacob's sons were all married, and had families of their own, yet, it should seem, they were still incorporated in one society, under the conduct and presidency of their father Jacob." },
      { reference: "Job 8:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This was the second of Job's friends that came to visit him, Job 2:11; and is mentioned next to Eliphaz there, and takes his turn in this controversy in the same side; which no doubt was agreed upon among themselves, as well as the part each should bear, and the general sentiment they should pursue, which was the same in them all." },
    ],
    [
      { reference: "Genesis 43:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the land of Canaan; it increased yet more and more: this is observed for the sake of what follows, showing the reason and necessity of Jacob's sons taking a second journey into Egypt." },
      { reference: "Job 9:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Bildad began with a rebuke to Job for talking so much, ch. viii. 2. In his sight shall no flesh living be justified, Ps. cxliii. 2. How should man be just with God?" },
    ],
    [
      { reference: "Genesis 44:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "And Joseph commanded the steward--The design of putting the cup into the sack of Benjamin was obviously to bring that young man into a situation of difficulty or danger, in order thereby to discover how far the brotherly feelings of the rest would be roused to sympathize with his distress and stimulate their exertions in procuring his deliverance." },
      { reference: "Job 10:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "My soul is weary of my life. Yet nothing of a temporal blessing is more desirable than life; every man, generally speaking, is desirous of life, and of a long life too; soul and body are near and intimate companions, and are usually loath to part; but Job was weary of his life, willing to part with it, and longed to be rid of it." },
    ],
    [
      { reference: "Genesis 45:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Joseph could not refrain himself. That he should not weep, as the Targum of Jonathan adds; at least he could not much longer refrain from tears, such an effect Judah's speech had on his passions: before all them that stood before him." },
      { reference: "Job 11:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Zophar lays to Job's charge, 1. loquacity, or talkativeness; 2. lying; 3. scoffing at God’s good providence, and men’s good counsel; 4. self-conceitedness and arrogance, besides rashness, boldness, &c. For want of better arguments against him, he falls foul upon him in this sort." },
    ],
    [
      { reference: "Genesis 46:1", author: "John Calvin", work: "Commentaries", text: "Because the holy man is compelled to leave the land of Canaan and to go elsewhere, he offers, on his departure, a sacrifice to the Lord, for the purpose of testifying that the covenant which God had made with his fathers was confirmed and ratified to himself." },
      { reference: "Job 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In this and the two following chapter Job makes answer to Zophar's discourse in the former; who having represented him as an ignorant man, he resents it, and begins his defence with a biting sarcasm on him and his friends, as being self-conceited, and having an high opinion of their own wisdom, as if none had any but themselves, Job 12:1." },
    ],
    [
      { reference: "Genesis 47:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Joseph . . . told Pharaoh, My father and my brethren--Joseph furnishes a beautiful example of a man who could bear equally well the extremes of prosperity and adversity." },
      { reference: "Job 13:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "All he had before said his eye had seen confirmed by many instances, and his ear had heard seconded by many authorities, and he well understood it and what use to make of it." },
    ],
    [
      { reference: "Genesis 48:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Behold, thy father is sick. And yet it was \"Jacob have I loved.\" So, \"Behold, he whom thou lovest is sick.\" Si amatur, quomodo infirmatur? saith a father." },
      { reference: "Job 14:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "God is indeed the great original of human life, for he breathed into man the breath of life and in him we live; but we date it from our birth, and thence we must date both its frailty and its pollution." },
    ],
    [
      { reference: "Genesis 49:1", author: "John Calvin", work: "Commentaries", text: "In the former chapter, the blessing on Ephraim and Manasseh was related Genesis 48:1, because, before Jacob should treat of the state of the whole nation about to spring from him, it was right that these two grandsons should be inserted into the body of his sons." },
      { reference: "Job 15:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Eliphaz here falls very foul upon Job, because he contradicted what he and his colleagues had said, and did not acquiesce in it and applaud it, as they expected." },
    ],
    [
      { reference: "Genesis 50:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Joseph is here paying his last respects to his deceased father. With tears and kisses, and all the tender expressions of a filial affection, he takes leave of the deserted body, v. 1." },
      { reference: "Job 16:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter and the following contain Job's reply to the preceding discourse of Eliphaz, in which he complains of the conversation of his friends, as unprofitable, uncomfortable, vain, empty, and without any foundation, Job 16:1; and intimates that were they in his case and circumstances, tie should behave in another manner towards them, not mock at them, but comfort them, Job 16:4." },
    ],
    [
      { reference: "Exodus 1:1", author: "John Calvin", work: "Commentaries", text: "The promise given to Abraham was not ineffectual, that his seed should be multiplied “as the stars of the heaven, and as the sand which is upon the sea-shore.” However, he only mentions by name the twelve patriarchs who went down with their father Jacob, and then sums up the whole number of persons, as in two other passages." },
      { reference: "Job 18:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "How long will it be ere ye make an end of words? 'Ye' means the other two friends of Job, whom Bildad charges with having spoken mere \"words,\" that is, empty speeches; opposed to \"mark,\" that is, come to reason, consider the question intelligently; and then let us speak." },
    ],
    [
      { reference: "Exodus 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Moses was a Levite, both by father and mother. Jacob left Levi under marks of disgrace (Gen. xlix. 5); and yet, soon after, Moses appears a descendant from him, that he might typify Christ, who came in the likeness of sinful flesh and was made a curse for us." },
      { reference: "Job 19:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Job answered and said, having heard Bildad out without giving him any interruption; and when Bildad had finished his oration, Job rose up in his own defence, and put in his answer as follows." },
    ],
    [
      { reference: "Exodus 3:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Jethro was either the same with Reuel or Raguel, spoken of in the preceding chapter; or, as others think, a son of his, the father being now dead; seeing it was now forty years since Moses came into Midian, Acts 7:30." },
      { reference: "Job 20:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. Zophar begins very passionately, and seems to be in a great heat at what Job had said. The best counsel is too often ill taken from an antagonist, and therefore usually may be well spared." },
    ],
    [
      { reference: "Exodus 4:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And Moses answered and said, But, behold, they will not believe me. They had formerly refused him, \"and thrust him away.\" And so they might again, if he had not somewhat to show for his extraordinary calling." },
      { reference: "Job 21:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Job answered and said, in reply to what Zophar had asserted concerning the prosperity of the wicked being only for a short time (Job 20:5). He most clearly proves the contrary, and that in many instances their prosperity continues as long as they live; that they die in it, and it is enjoyed by their posterity after them." },
    ],
    [
      { reference: "Exodus 5:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Moses and Aaron went into Pharaoh's palace. Pharaoh's name, some say, was Cenchres, others Amenophis, according to Manetho and Chaeremon; and being introduced by the proper officer at court for that purpose, they addressed him in the following manner: 'Thus saith the Lord God of Israel,' as ambassadors of him who is King of kings, and Lord of lords." },
      { reference: "Job 22:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "We shall do well to take notice what a dangerous thing it is to give way to unruly passions, which, like heavy bodies down steep hills, once in motion, move themselves, and know no ground but the bottom." },
    ],
    [
      { reference: "Exodus 6:1", author: "John Calvin", work: "Commentaries", text: "Moses was indeed unworthy of receiving so kind and gentle a reply from God; but the Father of all goodness of His infinite mercy pardoned both the sins of Moses and of the people, that He might effect the deliverance which he had determined." },
      { reference: "Job 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Job answered and said in reply to Eliphaz; for though he does not direct his discourse to him, nor take any notice of his friends; yet, as a proof of his innocence, against his and their accusations and charges, he desires no other than to have his cause laid before God himself, by whom he had no doubt he should be acquitted." },
    ],
    [
      { reference: "Exodus 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. God encourages Moses to go to Pharaoh, and at last silences all his discouragements. The Egyptians, who would not know the Lord, should be made to know him." },
      { reference: "Job 24:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Job does not doubt that the times of judgment are appointed: nay, he asserts it (Job 21:30); what he wishes is that God would let all now see that it is so." },
    ],
    [
      { reference: "Exodus 8:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Pharaoh is here first threatened and then plagued with frogs, as afterwards, in this chapter, with lice and flies, little despicable inconsiderable animals, and yet by their vast numbers rendered sore plagues to the Egyptians." },
      { reference: "Job 25:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "A pithy and ponderous speech he here maketh, though little to the purpose, for he quite digresseth from the question in hand concerning the wicked’s flourishing, and saints’ sufferings, he chooseth to sing the same song with his fellows, concerning the power and purity of God above all creatures." },
    ],
    [
      { reference: "Exodus 9:1", author: "John Calvin", work: "Commentaries", text: "No complaint or expostulation of Moses is here recounted; and it is possible that he was quiet and silent, whilst God foresaw what it was necessary to do, and even commanded what He would have done." },
      { reference: "Job 27:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Job's discourse here is called a parable (mashal), the title of Solomon's proverbs, because it was grave and weighty, and very instructive, and he spoke as one having authority." },
    ],
    [
      { reference: "Exodus 10:1", author: "John Calvin", work: "Commentaries", text: "Moses passes on to another plague, whereby God took vengeance on the treachery and obstinacy of the wicked king; viz., that He gave over the remaining produce of the year, which He had spared, to be eaten and devoured by locusts." },
      { reference: "Job 28:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "A place for gold is a place where gold may be found, which men refine. Not as English Version, \"A place--where,\" (Mal 3:3). Contrasted with gold found in the bed and sand of rivers, which does not need refining; as the gold dug from a mine does." },
    ],
    [
      { reference: "Exodus 11:1", author: "John Calvin", work: "Commentaries", text: "Moses now relates that it was not with self-conceived confidence that he was lately so elated, as we have seen him; but because he had been forewarned by divine revelation that the end of the contests was now near, and that nothing now remained but that Pharaoh should fall by his mortal wound." },
      { reference: "Job 29:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "No reply being made, Job proceeds to illustrate the mysteriousness of God's dealings, as set forth (Job 28:1-28) by his own case." },
    ],
  ],
  // March
  [
    [
      { reference: "Exodus 12:21", author: "John Calvin", work: "Commentaries", text: "This is spoken of its annual celebration, which was as well a monument of their exodus as a symbol of their future deliverance." },
      { reference: "Job 30:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "But now they that are younger than I have me in derision. This troubled him much more than all his sores and sicknesses; that every young shackrag slighted him, and laughed him to scorn." },
    ],
    [
      { reference: "Exodus 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter begins with an order to sanctify or set apart the firstborn of man and beast to the Lord, Exodus 13:1 and the people of Israel are charged to keep the feast of unleavened bread in its season, from year to year, when they came into the land of Canaan, the reason of which they were to acquaint their children." },
      { reference: "Job 31:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The lusts of the flesh, and the love of the world, are the two fatal rocks on which multitudes split; against these Job protests he was always careful to stand upon his guard." },
    ],
    [
      { reference: "Exodus 14:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Speak unto the children of Israel, that they turn and encamp--The Israelites had now completed their three days' journey, and at Etham the decisive step would have to be taken whether they would celebrate their intended feast and return, or march onwards by the head of the Red Sea into the desert, with a view to a final departure." },
      { reference: "Job 32:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "So these three men ceased to answer Job, because he was righteous in his own eyes. They were his three friends, Eliphaz the Temanite, Bildad the Shuhite, and Zophar the Naamathite, who came to visit and comfort him under his afflictions; but unawares they were led into a controversy with him, occasioned by some rash and impatient expressions of his; which controversy had been carried on between them a considerable time, but now dropped." },
    ],
    [
      { reference: "Exodus 15:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then sang Moses and the children of Israel this song unto the Lord. This is the first song recorded in Scripture, though no doubt before this time songs of praise were sung to the Lord; the people of God having occasion in all ages more or less to sing his praises." },
      { reference: "Job 33:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The good soul lieth low at God’s feet and saith, \"Speak, Lord, for thy servant heareth.\" All that the Lord our God shall speak unto us, that will we hear and do, Deu 5:27." },
    ],
    [
      { reference: "Exodus 16:1", author: "John Calvin", work: "Commentaries", text: "Moses relates, that, when after a month the people came to the wilderness of Sin near Mount Sinai, and when their provision failed, they rebelled against God and Moses, and manna, a new and unusual kind of food, was given them from heaven." },
      { reference: "Job 34:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "It is reasonable to suppose that Elihu made a considerable pause, to see whether Job would make any reply to what he had delivered, or object to what he had said; which he gave him free liberty to do, if he had anything upon his mind." },
    ],
    [
      { reference: "Exodus 17:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The strait that the children of Israel were in for want of water; once before the were in the like distress, and now, a second time, v. 1." },
      { reference: "Job 35:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Thinkest thou this to be right, that thou saidst, My righteousness is more than God's? 'More than' is rather, as in Job 9:2; Job 25:4 : \"I am righteous (literally, my righteousness is) before God.\"" },
    ],
    [
      { reference: "Exodus 18:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Jethro heard of all that God had done for Moses, and for Israel his people. And thereby he was converted, say the Rabbis, being the first proselyte to the Jewish Church that we read of in the Scripture." },
      { reference: "Job 36:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Once more Elihu begs the patience of the auditory, and Job's particularly, for he has not said all that he has to say, but he will not detain them long." },
    ],
    [
      { reference: "Exodus 19:1", author: "John Calvin", work: "Commentaries", text: "This chapter informs us by what means God rendered the people attentive and teachable when He would promulgate His laws. To this end, then, it was engraved upon the tables of stone, and written in a book, that the marvelous grace, which God had conferred on the race of Abraham, should never sink into oblivion." },
      { reference: "Job 37:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The eye and the ear are the two learning senses; and therefore, though such a circumstance is possible, they say it was never known in fact that any one was born both blind and deaf." },
    ],
    [
      { reference: "Exodus 20:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "All the ten are of divine authority. Papists disannulling the second, that yet they may retain the number of ten words, so loath are heretics to have their asses’ ears seen, divide the last, which yet is called \"the commandment,\" not the commandments." },
      { reference: "Job 38:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Jehovah appears unexpectedly in a whirlwind (already gathering Job 37:1-2), the symbol of \"judgment\" (Psa 50:3-4, &c.), to which Job had challenged Him." },
    ],
    [
      { reference: "Exodus 21:1", author: "John Calvin", work: "Commentaries", text: "This passage and Deuteronomy 15:12 contain the same appointment, namely, that as to the Hebrews slavery must end at the seventh year; for God would have the children of Abraham, although obliged to sell themselves, to differ from heathen and ordinary slaves." },
      { reference: "Job 39:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Even wild beasts, cut off from all care of man, are cared for by God at their seasons of greatest need." },
    ],
    [
      { reference: "Exodus 22:1", author: "John Calvin", work: "Commentaries", text: "Thus far God has proclaimed Himself the avenger of iniquities, and, citing thieves before His tribunal, has threatened them with eternal death." },
      { reference: "Job 40:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Moreover the Lord answered Job, and said. Hic verisimile est aliquantisper Deum tacuisse, saith Mercer. Here it is likely that God held his peace awhile, and seeing that Job replied not, he added the following words, the more fully to convince and affect him." },
    ],
    [
      { reference: "Exodus 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Thou shalt not raise a false report. This means a false report of a neighbour, or of any man whatever, whether secretly by private slanders, whispers, backbiting and tale bearing, by innuendos, detracting from his good name and credit, suggesting things false and wicked concerning him; or publicly in a court of judicature, bringing a false accusation, laying a false charge, and bearing a false testimony against him." },
      { reference: "Job 41:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Whether this leviathan be a whale or a crocodile is a great dispute among the learned, which I will not undertake to determine; some of the particulars agree more easily to the one, others to the other; both are very strong and fierce, and the power of the Creator appears in them." },
    ],
    [
      { reference: "Exodus 24:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Moses came and told the people all the words of the Lord--The rehearsal of the foregoing laws and the ten commandments, together with the promises of special blessings in the event of their obedience, having drawn forth from the people a unanimous declaration of their consent, it was forthwith recorded as the conditions of the national covenant." },
      { reference: "Job 42:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Job answered the Lord, and said. Though he had said he would answer no more, Job 40:5; yet he might mean not in the manner he had, complaining of God and justifying himself; besides he might change his mind without any imputation of falsehood or a lie; see Jeremiah 20:9." },
    ],
    [
      { reference: "Exodus 25:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In this chapter an order is given for a freewill offering towards various things for the worship and service of God, and the materials to be offered, which would be useful and acceptable, are mentioned particularly, Exodus 25:1, as also another order to build a sanctuary for God, after a model that he would give, Exodus 25:8." },
      { reference: "Proverbs 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Solomon was king in Jerusalem, which was now the Israel of Israel, as Athens was, in its flourish, said to be the Greece of Greece; yea, the soul, and sun, and eye of Greece; yea, the common school of all mankind." },
    ],
    [
      { reference: "Exodus 26:1", author: "John Calvin", work: "Commentaries", text: "In the whole construction of the tabernacle we must remember what we have already seen, that the Israelites were instructed by external figures how precious a thing is the worship of God, and therefore that they must diligently beware lest it should be polluted by any meanness." },
      { reference: "Proverbs 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "These are either the continuation of the words of Solomon to his son Rehoboam; or to anyone that came to him for instruction, or was within the reach of being taught by him; whom he addresses in this tender and affectionate manner, in order to gain his attention to what he was about to say." },
    ],
    [
      { reference: "Exodus 27:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "As God intended in the tabernacle to manifest his presence among his people, so there they were to pay their devotions to him, not in the tabernacle itself (into that only the priests entered as God's domestic servants), but in the court before the tabernacle, where, as common subjects, they attended." },
      { reference: "Proverbs 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "God must be feared, honored, and trusted, and filial submission, under chastisement, exhibited. The excellence of wisdom urged and illustrated by its place in the divine counsels." },
    ],
    [
      { reference: "Exodus 28:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Christ also was \"taken from among men,\" to mediate and negotiate man’s cause with God: and this honour he assumed not to himself, but it was given him from above." },
      { reference: "Proverbs 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The invitation which Solomon gives to his children to come and receive instruction from him (v. 1, 2): Hear, you children, the instruction of a father." },
    ],
    [
      { reference: "Exodus 29:1", author: "John Calvin", work: "Commentaries", text: "First, since the whole human race is corrupt and infected with many impurities, so that his uncleanness prevents every single individual from having access to God, Moses, before he consecrates the priests, washes them by the sprinkling of water, in order that they may be no longer deemed to be of ordinary rank." },
      { reference: "Proverbs 5:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Solomon here addresses himself to his son, that is, to all young men, as unto his children, whom he has an affection for and some influence upon." },
    ],
    [
      { reference: "Exodus 30:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Thou shalt make an altar to burn incense upon, &c.--Its material was to be like that of the ark of the testimony, but its dimensions very small ." },
      { reference: "Proverbs 6:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "He bids him here beware, in the second place, of idleness, one of the two great enemies to thrift, without which there can be no good house kept. The royalty of Solomon could not have consisted, for all his riches, without forecast and frugality." },
    ],
    [
      { reference: "Exodus 31:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After the Lord had given Moses instructions about building a tabernacle, the model of which he had shown him, and what should be the furniture of it, who should minister in it, and what clothes they should wear, he acquaints him that he had provided artificers for this service." },
      { reference: "Proverbs 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Solomon speaks in God's name; for it is God's commandments that we are to keep, his words, his law. We must keep it as our life: Keep my commandments and live (v. 2), not only, \"Keep them, and you shall live;\" but, \"Keep them as you would your life, as those that cannot live without them.\"" },
    ],
    [
      { reference: "Exodus 32:1", author: "John Calvin", work: "Commentaries", text: "In this narrative we perceive the detestable impiety of the people, their worse than base ingratitude, and their monstrous madness, mixed with stupidity." },
      { reference: "Proverbs 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And shall a harlot be sooner heard than she? Shall men prefer dross before gold, acorns before wheat, a swinesty before a sanctuary, dirty delights and sensual pleasures before peace that passeth all understanding, joy unspeakable and full of glory?" },
    ],
    [
      { reference: "Exodus 33:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The command to depart and go up hence was not spoken from the place where Moses was, which was the top of the mount, but from where the camp of Israel was, at the bottom of the mount; where they had lain encamped some time, but were now ordered to proceed on their journey: thou, and the people which thou hast brought up out of the land of Egypt." },
      { reference: "Proverbs 9:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Wisdom is here introduced as a magnificent and munificent queen, very great and very generous; that Word of God is this Wisdom in which God makes known his goodwill towards men; God the Word is this Wisdom, to whom the Father has committed all judgment." },
    ],
    [
      { reference: "Exodus 34:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Hew thee two tables of stone like unto the first--God having been reconciled to repentant Israel, through the earnest intercession, the successful mediation of Moses, means were to be taken for the restoration of the broken covenant." },
      { reference: "Proverbs 10:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The proverbs of Solomon. This title is repeated from Proverbs 1:1; and very properly stands here; since here begin those pithy sentences of Solomon, which bear the name of proverbs; the preceding chapters being a sort of preface or introduction to them." },
    ],
    [
      { reference: "Exodus 35:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Moses gathered all the congregation of the children of Israel together. According to Jarchi, this was on the morrow after the day of atonement, that is, the next day after his descent from the mount; for he was desirous of setting about the building of the tabernacle, and making all things appertaining to it as soon as possible; which had been retarded through the sin of the golden calf, and making reconciliation for that." },
      { reference: "Proverbs 11:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "A false balance is a kind of fraud that falls heaviest upon the poor, who are fain to fetch in everything by the penny. Hither may be referred corruptions in courts, and partialities in church businesses." },
    ],
    [
      { reference: "Exodus 36:1", author: "John Calvin", work: "Commentaries", text: "Although Moses might have seemed to be unnecessarily prolix in recording the injunctions which God gave respecting the building of the tabernacle, yet he repeats the same narrative here almost in the same words; and this he does with the best design, and for very good reasons." },
      { reference: "Proverbs 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Whoso loveth instruction loveth knowledge. He who loves instruction loves the instruction of Wisdom, or Christ, Proverbs 4:13; the means of instruction, the Scriptures, which are profitable for instruction in righteousness, and are written for our learning; the Gospel, which instructs into the person, office, and grace of Christ; the ministers of the word, who are so many instructors in Christ." },
    ],
    [
      { reference: "Exodus 37:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Bezaleel made the ark--The description here given of the things within the sacred edifice is almost word for word the same as that contained in Exo. 25:1-40." },
      { reference: "Proverbs 13:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Among the children of the same parents it is no new thing for some to be hopeful and others the contrary; now here we are taught to distinguish." },
    ],
    [
      { reference: "Exodus 38:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Bezaleel having finished the gold-work, which, though the richest, yet was ordered to lie most out of sight, in the tabernacle itself, here goes on to prepare the court, which lay open to the view of all." },
      { reference: "Proverbs 14:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Lo, such is the guise of the good housewife. As the husband is as the head from whom all the sinews do flow, so she is as the hands into which they flow, and enable them to do their office." },
    ],
    [
      { reference: "Exodus 39:1", author: "John Calvin", work: "Commentaries", text: "The description of the sacerdotal garments, which is repeated in this chapter, is more accurate than it would have been had he been speaking of some unimportant matter." },
      { reference: "Proverbs 15:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Reason will be better spoken, and a righteous cause better pleaded, with meekness then with passion; hard arguments do best with soft words." },
    ],
    [
      { reference: "Exodus 40:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "It would be difficult to understand why so long a period was spent in preparing the materials of a movable pavilion, were it not for what we are told of the vast dimensions of the tabernacle, as well as the immense variety of curious and elaborate workmanship which its different articles of furniture required." },
      { reference: "Proverbs 16:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The preparations of the heart in man. Solomon saith not ‘of man’ as if it were in man’s power to dispose of his own heart, but \"in man,\" as wholly wrought by God; for our sufficiency is not in ourselves, but \"in him (as we live, so) we move\" - understand it of the motions of the mind also." },
    ],
    [
      { reference: "Leviticus 1:1", author: "John Calvin", work: "Commentaries", text: "Let those who choose to hunt for allegories receive the praise they covet; my object is only to profit my readers, and it will suffice briefly to sum up what I think useful to be known." },
      { reference: "Proverbs 17:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Better is a dry morsel with quietness, though there be not so much as a little vinegar to dip in. The Hebrew word properly signifies a morsel of bread, as Rabbi Elias tells us." },
    ],
    [
      { reference: "Leviticus 2:1", author: "John Calvin", work: "Commentaries", text: "In this chapter Moses prescribes the rules for those offerings to which the name of minha is peculiarly given. We know that God is not attracted either by sweetness of taste nor by pleasant scents; but it was useful to teach a rude people by these symbols, lest they should corrupt God’s service by their own foolish inventions." },
      { reference: "Proverbs 18:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Through desire a man, having separated himself, seeketh and intermeddleth with all wisdom. The practice hereof we may observe in the Pharisees, those old Separatists, who slandered all that our Saviour did; and in their pertinacious malice, never left till they had slain him for a deceiver of the people." },
    ],
  ],
  // April
  [
    [
      { reference: "Leviticus 4:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The Lord continued to speak to Moses, or, after some pause made, proceeded to speak to him, and give things in commandment concerning the sin offering, what it should be, and for whom, as follows." },
      { reference: "Proverbs 19:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Better is the poor that walketh in his integrity. Let him be honest and walk in integrity, let him keep a good conscience and make it appear that he does so, let him always speak and act with sincerity when he is under the greatest temptations to dissemble and break his word, and then let him value himself upon that, for all wise and good men will value him." },
    ],
    [
      { reference: "Leviticus 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "If a soul . . . hear the voice of swearing--or, according to some, \"the words of adjuration.\"" },
      { reference: "Proverbs 20:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Wine deceives a man; it not only overcomes him before he is aware, but it promises him a pleasure which it does not give; but, on the contrary, excessive drinking gives him pain, and so mocks him; yea, it exposes him to reproach and disgrace, and to the mockery and derision of others." },
    ],
    [
      { reference: "Leviticus 6:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The Lord continued his speech with Moses, for the same law of the trespass offering is still discoursed of, only with respect to different persons: saying: as follows." },
      { reference: "Proverbs 21:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Be kings never so absolute and unaccountable to any, yet are they ruled and overruled by him \"that is higher than the highest,.\"" },
    ],
    [
      { reference: "Leviticus 7:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Likewise this is the law of the trespass offering--This chapter is a continuation of the laws that were to regulate the duty of the priests respecting the trespass offerings." },
      { reference: "Proverbs 22:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here are two things which are more valuable and which we should covet more than great riches:—1." },
    ],
    [
      { reference: "Leviticus 8:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Take Aaron and his sons--The consecration of Aaron and his sons had been ordered long before (Exo. 29:1-46), but it is now described with all the details of the ceremonial, as it was gone through after the tabernacle was completed and the regulations for the various sacrifices enacted." },
      { reference: "Proverbs 23:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The sin we are here warned against is luxury and sensuality, and the indulgence of the appetite in eating and drinking, a sin that most easily besets us." },
    ],
    [
      { reference: "Leviticus 9:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And it came to pass on the eighth day. This was the very next day after the priest’s consecration, that no time might be lost. \"I made haste and delayed not,\" &c. \"Then said I, Lo I come: in the volume of the book it is written of me,\" &c." },
      { reference: "Proverbs 24:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The caution given is much the same with that which we had before (ch. xxiii. 17), not to envy sinners, not to think them happy, nor to wish ourselves in their condition, though they prosper ever so much in this world, and are ever so merry and ever so secure." },
    ],
    [
      { reference: "Leviticus 10:1", author: "John Calvin", work: "Commentaries", text: "A memorable circumstance is here recorded, from whence it appears how greatly God abominates all the sins whereby the purity of religion is corrupted." },
      { reference: "Proverbs 25:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "This verse is the title of this latter collection of Solomon's proverbs, for he sought out and set in order many proverbs, that by them he might be still teaching the people knowledge, Eccl. xii. 9." },
    ],
    [
      { reference: "Leviticus 11:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The Lord spake unto Moses and to Aaron--These laws, being addressed to both the civil and ecclesiastical rulers in Israel, may serve to indicate the twofold view that is to be taken of them." },
      { reference: "Proverbs 26:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Honour is as fit for a fool as a gold ring for a swine’s snout. Sedes prima et vita ima, will never suit." },
    ],
    [
      { reference: "Leviticus 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Aaron is addressed again, though left out in the preceding law, because the laws concerning leprosy chiefly concerned the priests, whose business it was to judge of it, and cleanse from it." },
      { reference: "Proverbs 27:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "A good caution against presuming upon time to come: Boast not thyself, no, not of to-morrow, much less of many days or years to come." },
    ],
    [
      { reference: "Leviticus 14:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. It is supposed that the plague of the leprosy was not an incurable disease. The judgment of the cure, as well as that of the disease, was referred to the priest." },
      { reference: "Proverbs 28:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The wicked flee when no man pursueth. They flee through the terrors of a guilty conscience, as in Cain and others, who fear where no immediate cause of fear is, and are frightened with their own shadows; and as Gaal was with the shadow of the mountains, he took for an army of men, as his friend told him, Judges 9:36." },
    ],
    [
      { reference: "Leviticus 15:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Aaron is spoken to as well Moses, because some of these purifications, after mentioned, depended on the priest, as the affair of profluvious men and women, as Gersom observes: saying; as follows." },
      { reference: "Proverbs 29:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The obstinacy of many wicked people in a wicked way is to be greatly lamented. The issue of this obstinacy is to be greatly dreaded: Those that go on in sin, in spite of admonition, shall be destroyed; those that will not be reformed must expect to be ruined; if the rods answer not the end, expect the axes." },
    ],
    [
      { reference: "Leviticus 16:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "After the death of the two sons of Aaron, when they offered before the Lord, and died--It is thought by some that this chapter has been transposed out of its right place in the sacred record, which was immediately after the narrative of the deaths of Nadab and Abihu ." },
      { reference: "Proverbs 30:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Here begins, according to Aben Ezra, the fourth part of this book; though, according to others, it is the fifth;; Who this Agur was is a matter of doubt; some of the Jewish writers, as Jarchi and Gersom, and likewise some Christian writers, take him to be Solomon himself, who calls himself Agur, which is said to signify \"a gatherer\"." },
    ],
    [
      { reference: "Leviticus 17:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In this chapter a law is given, ordering all sorts of persons, Israelites and sojourners, to bring their sacrifices to the door of the tabernacle of the congregation, on pain of being cut off, Leviticus 17:1; and a special and particular prohibition of sacrificing to devils is delivered out, Leviticus 17:7." },
      { reference: "Proverbs 31:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The words of king Lemuel, the prophecy that his mother taught him. Lemuel she calls him, because God had owned him. \"I will be his father, and be shall be my son\"; and was \"with him\" so long as he was \"with God,\" according to 2Ch 15:2." },
    ],
    [
      { reference: "Leviticus 18:1", author: "John Calvin", work: "Commentaries", text: "I have not introduced this declaration amongst other similar ones, which had for their object the preparation of their minds for the reverent reception of the Law, because, whatever conformity there may be in the words themselves, in their substance there is a great difference; for they were general, whereas this is specially confined to a single point." },
      { reference: "Ecclesiastes 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The words of the Preacher, the son of David, king in Jerusalem. Or, the preacher's sermon. The whole book is one continued discourse, and an excellent one it is; consisting not of mere words, but of solid matter; of things of the greatest importance, clothed with words apt and acceptable, which the preacher sought out, Ecclesiastes 12:10." },
    ],
    [
      { reference: "Leviticus 19:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Moses is ordered to deliver the summary of the laws to all the congregation of the children of Israel (v. 2); not to Aaron and his sons only, but to all the people, for they were all concerned to know their duty." },
      { reference: "Ecclesiastes 2:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "I said in mine heart, Go to now, I will prove thee with mirth. By thee is meant my heart: I will test whether thou canst find that solid good in pleasure which was not in \"worldly wisdom.\" But this also proves to be \"vanity\" (Isa 50:11)." },
    ],
    [
      { reference: "Leviticus 20:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Moses is here directed to say that again to the children of Israel which he had in effect said before, v. 2." },
      { reference: "Ecclesiastes 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "To every thing there is a season, and a time to every purpose under the heaven. A set time is such as we can neither alter nor order. This is one of those keys that God carries under his own belt." },
    ],
    [
      { reference: "Leviticus 21:1", author: "John Calvin", work: "Commentaries", text: "All these things which follow tend to the same end, i.e., that the priests may differ from the rest of the people by notable marks, as if separated from ordinary men; for special purity became those who represented the person of Christ." },
      { reference: "Ecclesiastes 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Solomon had a large soul (1 Kings iv. 29) and it appeared by this, among other things, that he had a very tender concern for the miserable part of mankind and took cognizance of the afflictions of the afflicted." },
    ],
    [
      { reference: "Leviticus 22:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "A careless or irreverent use of things consecrated to God tends to dishonor the name and bring disrespect on the worship of God." },
      { reference: "Ecclesiastes 5:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Keep thy foot when thou goest to the house of God. To the house of God therefore, to the temple and synagogues, to the churches and oratories, steer thy course, take thy way." },
    ],
    [
      { reference: "Leviticus 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And the Lord spake unto Moses, saying, much about the same time as before. Having delivered to him various laws concerning the holiness of the people of Israel, who were to serve him, and of the holiness of the priests, that were to minister in holy things to him, and of the purity and perfections of their sacrifices, he here appoints various times and seasons, for the more special worship and service of him." },
      { reference: "Ecclesiastes 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "A great deal of evil there is under the sun. There is a world above the sun where there is no evil, yet God causes his sun to shine upon the evil as well as upon the good, which is an aggravation of the evil." },
    ],
    [
      { reference: "Leviticus 24:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Care is here taken, and orders are given, for the decent furnishing of the candlestick and table in God's house. The people were to provide oil (v. 2), and this, as every thing else that was to be used in God's service, must be of the best, pure olive-oil, beaten, probably it was double-strained." },
      { reference: "Ecclesiastes 7:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The word \"good\" is not in the text, but is rightly supplied, as it is by Jarchi; for of no other name can this be said; that which is not good cannot be better." },
    ],
    [
      { reference: "Leviticus 25:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And the Lord spake unto Moses in mount Sinai. This was not when Moses was with the Lord on that mount forty days, but after he came down from thence, even after the tabernacle was set up, while the children of Israel where encamped about that mountain, and before they took their journey from thence." },
      { reference: "Ecclesiastes 8:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. An encomium of wisdom (v. 1), that is, of true piety, guided in all its exercises by prudence and discretion." },
    ],
    [
      { reference: "Leviticus 26:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Ye shall make you no idols--Idolatry had been previously forbidden (Exo 20:4-5), but the law was repeated here with reference to some particular forms of it that were very prevalent among the neighboring nations." },
      { reference: "Ecclesiastes 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "For all this I considered in mine heart, even to declare all this. What goes before, in the latter end of the preceding chapter, concerns the various providences of God, the difficulty of finding out the reasons of them, and the fruitlessness of attempting it; and what follows concerns the work of Providence." },
    ],
    [
      { reference: "Leviticus 27:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After he had delivered the body of laws in the preceding chapter, which by the close of the last seem to have been finished; but here some rules and instructions concerning vows are given, which a man was not obliged to make, but which he did of his own freewill and good pleasure: saying; as follows." },
      { reference: "Ecclesiastes 10:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The Preacher had said that \"one sinner destroys much good\"; here he affirms the same of \"one sin\"; be it but a small sin, a peccadillo, no bigger than a few \"dead flies\" fallen into a pot of sweet odours, it is of that stinking nature, that it stains a good man’s esteem, and blows his reputation." },
    ],
    [
      { reference: "Numbers 1:1", author: "John Calvin", work: "Commentaries", text: "Although this is the first numbering of the people, of which we have an account, still, inasmuch as God had already imposed a tax upon every person, the amount of which has been recorded, we infer that it was in fact the second." },
      { reference: "Ecclesiastes 11:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "As the wise man had often suggested that nothing was better for a man than to enjoy the good of his labour himself, he here advises to let others, the poor, have a share with him." },
    ],
    [
      { reference: "Numbers 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is the general appointment given both for their orderly encampment where they rested and their orderly march when they moved. We do but pitch our tents in this world, and have in it no continuing city. Let us, therefore, while we are pitching in this world, be pressing through it." },
      { reference: "Ecclesiastes 12:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "As Ecc 11:9-10 showed what youths are to shun, so this verse shows what they are to follow. Creator--\"Remember\" that thou art not thine own, but God's property; for He has created thee (Psa 100:3)." },
    ],
    [
      { reference: "Numbers 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "These are the generations of Aaron and Moses: Aaron's sons were his by nature, and Moses' sons were his by education and instruction. See 1Co 4:15 Gal 4:12, So the Jesuits call themselves padres, and require of their novices blind obedience, which is more than ever Moses did." },
      { reference: "Song of Solomon 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the title of this book. The nature of it is that it is a song, that it might the better answer the intention, which is to stir up the affections and to heat them, which poetry will be very instrumental to do." },
    ],
    [
      { reference: "Numbers 4:1", author: "John Calvin", work: "Commentaries", text: "This census had a different object from the former one, which we have just been considering, viz., that an equal distribution of the charges should be made in proportion to the number of the individuals." },
      { reference: "Song of Solomon 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "See here, I. What Christ is pleased to compare himself to; and he condescends very much in the comparison. The rose, for beauty and fragrance, is the chief of flowers, and our Saviour prefers the clothing of the lily before that of Solomon in all his glory." },
    ],
    [
      { reference: "Numbers 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Command the children of Israel, that they put out of the camp every leper--The exclusion of leprous persons from the camp in the wilderness, as from cities and villages afterwards, was a sanitary measure taken according to prescribed rules (Lev. 13:1-14:57)." },
      { reference: "Song of Solomon 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "By night on my bed I sought him whom my soul loveth. She had not a name good enough for him, so she makes use of this powerful periphrasis. Before he had been \"her beloved,\" but now \"the love of her soul,\" because now he had withdrawn himself." },
    ],
    [
      { reference: "Numbers 6:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And the Lord spake unto Moses, saying. This was at the same time, or immediately after the law concerning the woman suspected of adultery was given; with which the following law concerning Nazarites may be thought to have a close connection, as some Jewish writers observe, women being concerned in it as well as men." },
      { reference: "Song of Solomon 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. A large and particular account of the beauties of the church, and of gracious souls on whom the image of God is renewed, consisting in the beauty of holiness." },
    ],
    [
      { reference: "Numbers 7:1", author: "John Calvin", work: "Commentaries", text: "This was the second contribution of the people, after the completion of the Tabernacle; for although mention is only made of the princes, it is probable that each of them presented what the whole tribe had subscribed, since there was no private person at that time wealthy enough to give so much gold and silver of his own." },
      { reference: "Song of Solomon 5:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "So ready is the Lord Christ to fulfil the desires of them that fear him. Sometimes he not only grants their prayer, but fulfils their counsel, fits his mercy ad cardinero desiderii, as Augustine hath it, lets it be to his, even as they will." },
    ],
  ],
  // May
  [
    [
      { reference: "Numbers 8:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Whether immediately after the offerings of the princes, or at another time, is not certain; Aben Ezra thinks it was in the night God spake unto him, because then the lamps were lighted and burning: saying; as follows." },
      { reference: "Song of Solomon 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The enquiry which the daughters of Jerusalem made concerning Christ, v. 1. They still continue their high thoughts of the church, and call her, as before, the fairest among women; for true sanctity is true beauty." },
    ],
    [
      { reference: "Numbers 9:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Let the children of Israel also keep the passover at his appointed season, &c.--The date of this command to keep the passover in the wilderness was given shortly after the erection and consecration of the tabernacle and preceded the numbering of the people by a month." },
      { reference: "Song of Solomon 7:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "It is no unusual thing to describe the comeliness of women by their feet, and the ornaments of them; so Hebe is described by Homer as having beautiful feet, and Juno by her golden shoes: particular care was taken of, and provision made for, the shoes of queens and princesses in the eastern countries." },
    ],
    [
      { reference: "Numbers 10:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "When the following directions concerning the trumpets were given is not certain; it may he at the time when the order of the camps of Israel was fixed, and is here recorded before the journeying of them, which was one use they were to be put unto, Numbers 10:2; saying; as follows." },
      { reference: "Song of Solomon 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Oh that thou wert as my brother. Heb., Who will give thee for a brother to me? - q.d., Men may give me many other things, but God alone can give me thy brotherhood, love, and communion, which I wish above all, saith the bride here." },
    ],
    [
      { reference: "Numbers 11:1", author: "John Calvin", work: "Commentaries", text: "The ambiguous signification of the participle causes the translators to twist this passage into a variety of meanings. Others (though this seems to be more beside the mark) insert the adverb unjustly; as if Moses said, that their complaint was unjust, when they expostulated with God." },
      { reference: "Isaiah 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This is either the particular title of the prophecy contained in this single chapter, as Jarchi and Abarbinel think; seeing the second chapter Isaiah 2:1 begins with another title, \"the word that Isaiah saw\", etc. or rather it is the common title of the whole book." },
    ],
    [
      { reference: "Numbers 12:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "An Ethiopian woman--Hebrew, \"a Cushite woman\"--Arabia was usually called in Scripture the land of Cush, its inhabitants being descendants of that son of Ham (see on Exo 2:15) and being accounted generally a vile and contemptible race (see on Amo 9:7)." },
      { reference: "Isaiah 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The word that Isaiah saw was brought to him in a vision; something he saw when he received this message from God. John turned to see the voice that spoke with him." },
    ],
    [
      { reference: "Numbers 14:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And the people wept that night, as being too light of belief: the lies of the spies they took for oracles." },
      { reference: "Isaiah 3:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet, in the close of the foregoing chapter, had given a necessary caution to all not to put confidence in man, or any creature; he had also given a general reason for that caution, taken from the frailty of human life and the vanity and weakness of human powers." },
    ],
    [
      { reference: "Numbers 15:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Full instructions given concerning the meat-offerings and drink-offerings, which were appendages to all the sacrifices of animals. The beginning of this law is very encouraging: When you come into the land of your habitation which I give unto you, they you shall do so and so, v. 2." },
      { reference: "Isaiah 5:1", author: "John Calvin", work: "Commentaries", text: "The subject of this chapter is different from that of the former. It was the design of the Prophet to describe the condition of the people of Israel, as it then was, in order that all might perceive their faults, and might thus be led by shame and self-loathing to sincere repentance." },
    ],
    [
      { reference: "Numbers 16:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Korah, the son of Izhar, was first cousin to Moses and Aaron; for Izhar was brother to Amram their father." },
      { reference: "Isaiah 6:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Uzziah died--Either literal death, or civil when he ceased as a leper to exercise his functions as king , (Ch2 26:19-21). Isaiah could only have \"seen\" the Son, not the divine essence (Joh 1:18)." },
    ],
    [
      { reference: "Numbers 17:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Speak unto the children of Israel--The controversy with Moses and Aaron about the priesthood was of such a nature and magnitude as required a decisive and authoritative settlement." },
      { reference: "Isaiah 7:1", author: "John Calvin", work: "Commentaries", text: "Here is related a remarkable prophecy about the wonderful deliverance of Jerusalem, when it appeared to have been utterly ruined. In order, therefore, to make known the remarkable kindness of God, he enters into all the details, that they may perceive from what danger and from whose hand they have been delivered." },
    ],
    [
      { reference: "Numbers 19:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the divine appointment concerning the solemn burning of a red heifer to ashes, and the preserving of the ashes, that of them might be made, not a beautifying, but a purifying, water, for that was the utmost the law reached to; it offered not to adorn as the gospel does, but to cleanse only." },
      { reference: "Isaiah 8:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This is another prophecy, confirming the same thing that was promised in the preceding chapter Isaiah 7:1; namely, safety to the Jews from the two kings of Syria and Israel, which combined against them: take thee a great roll; or volume, a writing book, a roll of parchment, in which form the ancients used to write, Psalms 40:7." },
    ],
    [
      { reference: "Numbers 20:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then came the children of Israel, even the whole congregation, into the desert of Zin in the first month. This was not immediately after the transaction of the above things, recorded in the preceding chapters; as the sending of the spies into the land of Canaan, and their report of it; the business of Korah, and the giving of several laws respecting the priesthood, and the purification of the people; but thirty eight years after." },
      { reference: "Isaiah 9:8", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The preface to this prediction (v. 8): The Lord sent a word into Jacob, sent it by his servants the prophets. The sins charged upon the people of Israel, which provoked God to bring these judgments upon them." },
    ],
    [
      { reference: "Numbers 21:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "King Arad the Canaanite--rather, \"the Canaanite king of Arad\"--an ancient town on the southernmost borders of Palestine, not far from Kadesh." },
      { reference: "Isaiah 10:5", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "O Assyrian, the rod of mine anger. This is either as calling him to come against the land of Israel to spoil it, so Kimchi; or as grieving that he was obliged to make use of him in such a manner against his people; or as threatening him with ruin. So the Targum, Septuagint, and all the Oriental versions render it, \"woe to the Assyrian\"." },
    ],
    [
      { reference: "Numbers 22:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And the children of Israel set forward, and pitched in the plains of Moab on this side Jordan by Jericho. They came from the country of Bashan, where we read of them last, after they had conquered Og the king of it, and also Sihon king of the Amorites, and settled some of their tribes in both kingdoms; the particular place from whence they came hither, according to the account of their journeys, were the mountains of Abarim, Numbers 33:48." },
      { reference: "Isaiah 11:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And there shall come forth a rod out of the stem of Jesse. Here the prophet beginneth with his nativity, calling him a rod or twig, springing, not out of the stock of David, but out of the stump of Jesse, a mean man, and that then, when the royal family was sunk so low as from David the king to Joseph the carpenter." },
    ],
    [
      { reference: "Numbers 23:1", author: "John Calvin", work: "Commentaries", text: "We more positively conclude from hence that this degenerate prophet had been by no means wont to prophesy in accordance with pure revelations from God, but that the art of divination, in which he boasted, had some affinity to magical exorcisms, and was infected with many errors and deceptions." },
      { reference: "Isaiah 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The burden of Babylon, which Isaiah the son of Amoz did see. That is, a prophecy concerning Babylon, as the word is rendered, Proverbs 31:1. The Septuagint and Arabic versions translate it \"the vision\"; it signifies a taking up a speech against it, and pronouncing a heavy sentence on it, such an one as should sink it into utter destruction." },
    ],
    [
      { reference: "Numbers 24:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The blessing itself which Balaam here pronounces upon Israel is much the same with the two we had in the foregoing chapter; but the introduction to it is different." },
      { reference: "Isaiah 14:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "TACITUS, a heathen , attests the fact of numbers of the Gentiles having become Jews in his time." },
    ],
    [
      { reference: "Numbers 25:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And Israel abode in Shittim, and the people began to commit whoredom with the daughters of Moab. This was by the wicked counsel of Balaam, who knew well, that no one means hath more enriched hell than beautiful faces, and therefore taught Balak to lay this stumblingblock before the children of Israel; and is therein held by some to have sinned against the Holy Ghost." },
      { reference: "Isaiah 15:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The country of Moab was of small extent, but very fruitful. It bordered upon the lot of Reuben on the other side Jordan and upon the Dead Sea." },
    ],
    [
      { reference: "Numbers 26:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Observe here that Moses did not number the people but when God commanded him. David in his time did it without a command, and paid dearly for it." },
      { reference: "Isaiah 16:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet scoffs at the Moabites for not acknowledging God at the proper time, but recklessly waiting for the stroke of his hand, till they were completely destroyed." },
    ],
    [
      { reference: "Numbers 27:1", author: "John Calvin", work: "Commentaries", text: "A narrative is here introduced respecting the daughters of Zelophehad, of the family of Machir, who demanded to be admitted to a share of its inheritance; and the decision of this question might have been difficult, unless all doubt had been removed by the sentence of God Himself." },
      { reference: "Isaiah 17:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The burden of Damascus. Damascus is put before Israel (Ephraim, Isa 17:3), which is chiefly referred to in what follows, because it was the prevailing power in the league; with it Ephraim either stood or fell (Isa. 7:1-25)." },
    ],
    [
      { reference: "Numbers 28:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Command the children of Israel, and say unto them, My offering, and my bread for my sacrifices made by fire. My offering, and my bread, are used generally for the appointed offerings, and the import of the prescription is to enforce regularity and care in their observance." },
      { reference: "Isaiah 19:1", author: "John Calvin", work: "Commentaries", text: "The Prophet here prophesies against Egypt, because it was a kind of refuge to the Jews, whenever they saw any danger approaching them; for when they had forsaken God, to whom they ought to have had recourse, they thought that they had no help left to them but in the Egyptians." },
    ],
    [
      { reference: "Numbers 29:1", author: "John Calvin", work: "Commentaries", text: "I have already observed that the festivals are not here (generally) treated of, but only the sacrifices, by which their solemnization was to be graced." },
      { reference: "Isaiah 21:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The burden of the desert of the sea. This prophecy was given, among other ends, for a caution to them not to trust in such a tottering state. A Lapide saith, that about the time of this prophecy, Hezekiah was making a league and amity with Merodach, king of Babylon, to whose ambassadors he had showed all his treasures, and was well shent for it." },
    ],
    [
      { reference: "Numbers 30:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Moses spake unto the heads of the tribes concerning the children of Israel—that is, the princes of them, who could more easily be convened, and who used to meet on certain occasions, and on whom it lay to see various laws put in execution. He told them how the children of Israel ought to conduct and behave in the following case, it being an affair which concerned them all." },
      { reference: "Isaiah 22:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The title of this prophecy is very observable. It is the burden of the valley of vision, of Judah and Jerusalem; so all agree." },
    ],
    [
      { reference: "Numbers 31:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The Lord spake unto Moses, Avenge the children of Israel of the Midianites--a semi-nomad people, descended from Abraham and Keturah, occupying a tract of country east and southeast of Moab, which lay on the eastern coast of the Dead Sea." },
      { reference: "Isaiah 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The burden of Tyre. Or, a prophecy concerning the destruction of it. The Targum is, \"the burden of the cup of cursing, to give Tyre to drink.\" This was a famous city in Phoenicia, which exceeded in renown and grandeur all the cities of Syria and Phoenicia, and was much known for its trade and navigation, for which it was well situated by the sea." },
    ],
    [
      { reference: "Numbers 32:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now the children of Reuben and the children of Gad had a very great multitude of cattle. By which it seems that they had more in proportion than any of the other tribes; by what means it is not easy to say; very probably they were more addicted to the pastoral life, and took more delight in breeding cattle, and were more diligent in taking care of them: however, the reason for this observation presently follows." },
      { reference: "Isaiah 24:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "It must needs be a matter of some rare and marvellous consequence, that \"Behold\" - the \"oh yes!\" of the Holy Ghost - is thus set before." },
    ],
    [
      { reference: "Numbers 33:1", author: "John Calvin", work: "Commentaries", text: "These are the journeys of the children of Israel. As they remembered these journeys, they might at the same time reflect that God had so tempered the severity of their punishment, that He still preserved and sustained the despisers of his grace, notwithstanding their iniquity and unworthiness; and also that He carried on to the children (of the transgressors) the covenant which He had made with Abraham." },
      { reference: "Isaiah 25:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter contains a thanksgiving, or a triumphant song, upon the destruction of antichrist, and the antichristian states, for benefits and blessings bestowed upon the church, and for the setting up of the glorious kingdom of Christ in the Jerusalem state." },
    ],
    [
      { reference: "Numbers 34:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "This is the . . . land of Canaan--The details given in this chapter mark the general boundary of the inheritance of Israel west of the Jordan." },
      { reference: "Isaiah 26:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The church is a strong city, for it has walls and bulwarks, or counterscarps, and those of God's own appointing; for he has, in his promise, appointed salvation itself to be its defence." },
    ],
    [
      { reference: "Numbers 35:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Command the children of Israel, that they give unto the Levites cities to dwell in. Cities were allotted them, that they might live near together, and converse with one another about the law, to their mutual edification; and that in doubtful cases they might consult one another, and in all cases strengthen one another's hands." },
      { reference: "Isaiah 27:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In that day the Lord with his sore and great and strong sword shall punish leviathan. This is the day of God’s great assize, and of execution to be done on the enemy and the avenger. Now we know how well people are pleased when princes do justice upon great offenders." },
    ],
    [
      { reference: "Numbers 36:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the humble address which the heads of the tribe of Manasseh made to Moses and the princes, on occasion of the order lately made concerning the daughters of Zelophehad." },
      { reference: "Isaiah 28:1", author: "John Calvin", work: "Commentaries", text: "Isaiah now enters on another and different subject from that which goes before it; for this discourse must be separated from the former one." },
    ],
    [
      { reference: "Deuteronomy 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "These be the words which Moses spake. And surely he spake much, if he spake, as some cast it up, this whole Book in less than ten days’ space." },
      { reference: "Isaiah 29:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Woe to Ariel, to Ariel, the city where David dwelt. Ariel is Jerusalem; the name means \"Lion of God,\" that is, city rendered by God invincible: the lion is emblem of a mighty hero (Sa2 23:20)." },
    ],
    [
      { reference: "Deuteronomy 2:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "We compassed mount Seir many days--In these few words Moses comprised the whole of that wandering nomadic life through which they passed during thirty-eight years, shifting from place to place, and regulating their stations by the prospect of pasturage and water." },
      { reference: "Isaiah 30:1", author: "John Calvin", work: "Commentaries", text: "The Prophet exclaims against the Jews, because, when they were unable to bear the burden, when they were hard pressed by the Assyrians and other enemies, they fled to Egypt for help." },
    ],
    [
      { reference: "Deuteronomy 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then we turned, and went up the way to Bashan. Methinks I see the people’s ears linked to Moses' tongue with golden chains, as the heathens fable of their Hercules." },
      { reference: "Isaiah 31:1", author: "John Calvin", work: "Commentaries", text: "The Prophet again returns to the subject which he had handled at the beginning of the former chapter; for he still cries loudly against the Jews, whose ordinary custom it was, in seasons of danger, to resort, not to the Lord, but to the Egyptians." },
    ],
    [
      { reference: "Deuteronomy 4:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now therefore hearken, O Israel, unto the statutes and unto the judgments. These are the laws of God, moral, ceremonial, and judicial, which the Israelites are exhorted to attend to and obey, in consideration of the great and good things the Lord had done for them, ever since they came from Horeb, where they were given them." },
      { reference: "Isaiah 32:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the description of a flourishing kingdom. \"Blessed art thou, O land! when it is thus with thee, when kings, princes, and people, are in their places such as they should be.\"" },
    ],
  ],
  // June
  [
    [
      { reference: "Deuteronomy 5:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The difference between divinity and other sciences, is, that it is not enough to learn, but we must keep and do it; as lessons of music must be practised, and a copy not read only, but acted." },
      { reference: "Isaiah 33:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Woe to thee that spoilest, and thou wast not spoiled. Some understand this of Nebuchadnezzar; others of Sennacherib, which is more probable; it seems best to interpret it of the Romish antichrist. Kimchi thinks that, if it respects the times of Hezekiah, Sennacherib is meant; but if the times of the Messiah, then the king of nations that shall be in those days." },
    ],
    [
      { reference: "Deuteronomy 6:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now these are the commandments, the statutes, and the judgments. These are not the ten commandments repeated in the preceding chapter, but all others, whether moral, ceremonial, or judicial, afterwards declared; for what Moses now did was only to give a repetition and fresh declaration of such laws as he had before received, and delivered to the people." },
      { reference: "Isaiah 34:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In this chapter and the next, the prophet, for the terror of the wicked, and comfort of the godly, summeth up what he had said before concerning the destruction of the enemies and the restoration of the Church." },
    ],
    [
      { reference: "Deuteronomy 7:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "When the Lord thy God shall bring thee into the land whither thou goest to possess it. This is the land of Canaan they were just now going into to take possession of; their introduction into which is here, as in many other places, ascribed not to themselves, or their leaders, but to the Lord as their covenant God: and hath cast out many nations before thee; even all that were in it, the seven following." },
      { reference: "Isaiah 35:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet describes a wonderful change; for having in the former chapter described the destruction of Idumaea, and having said that it would be changed into a wilderness, he now promises, on the other hand, fertility to the wilderness, so that barren and waste lands shall become highly productive." },
    ],
    [
      { reference: "Deuteronomy 8:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The charge here given them is the same as before, to keep and do all God's commandments. To look back upon the wilderness through which God had now brought them: Thou shalt remember all the way which the Lord thy God led thee these forty years in the wilderness, v. 2." },
      { reference: "Isaiah 36:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Sennacherib's ultimate object was Egypt, Hezekiah's ally. Hence he, with the great body of his army (Ch2 32:9), advanced towards the Egyptian frontier, in southwest Palestine, and did not approach Jerusalem." },
    ],
    [
      { reference: "Deuteronomy 9:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Hear, O Israel: Thou art to pass over Jordan this day. It was all their business at present to hear, and yet Moses excites them so to do by an Oyez, as it were." },
      { reference: "Isaiah 37:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Observe here, that the best way to baffle the malicious designs of our enemies against us is to be driven by them to God and to our duty, and so to fetch meat out of the eater." },
    ],
    [
      { reference: "Deuteronomy 10:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Note, God's putting his law in our hearts, and writing it in our inward parts, furnish the surest evidence of our reconciliation to God and the best earnest of our happiness in him." },
      { reference: "Isaiah 38:1", author: "John Calvin", work: "Commentaries", text: "At what time that happened, whether after the siege, or during the siege, is not very evident; but it is unnecessary to give ourselves much trouble on that subject." },
    ],
    [
      { reference: "Deuteronomy 11:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Therefore thou shalt love the Lord thy God. Not to love them that so loved us, is to be worse than a publican, more hard-hearted than a Jew. That the three children burned not in the furnace was a miracle, so it is that men so favoured love not God." },
      { reference: "Isaiah 39:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "At that time Merodach-baladan, the son of Baladan, king of Babylon, sent letters and a present to Hezekiah. Merodach-baladan—for a hundred fifty years before the overthrow of Nineveh by Cyaxares the Mede, a succession of rulers, mostly viceroys of Assyria, ruled Babylon, from the time of Nabonassar, 747 B.C. That date is called \"the Era of Nabonassar.\"" },
    ],
    [
      { reference: "Deuteronomy 12:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "These are the statutes and judgments, which ye shall observe--Having in the preceding chapter inculcated upon the Israelites the general obligation to fear and love God, Moses here enters into a detail of some special duties they were to practise on their obtaining possession of the promised land." },
      { reference: "Isaiah 40:1", author: "John Calvin", work: "Commentaries", text: "The Prophet introduces a new subject; for, leaving the people on whom no favorable impression was made either by threatenings or by admonitions, on account of their desperate wickedness, he turns to posterity, in order to declare that the people who shall be humbled under the cross will experience no want of consolation even amidst the severest distresses." },
    ],
    [
      { reference: "Deuteronomy 13:1", author: "John Calvin", work: "Commentaries", text: "After having restrained the Israelites from the strange delusions of the Gentiles, Moses now forbids them from being too credulous if false teachers should arise from among themselves, and warns them diligently to beware of all novel inventions, and not to turn aside in the very least degree from the Law, at the instigation of any one." },
      { reference: "Isaiah 41:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Come as strong as they can into the court, with their best advocates and arguments, since they are to debate the cause concerning their religion." },
    ],
    [
      { reference: "Deuteronomy 15:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "At the end of every seven years thou shalt make a release. This release was not of servants, for they were not to be dismissed from their service until they had served six years, as is directed to in a following law." },
      { reference: "Isaiah 42:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We are sure that these verses are to be understood of Christ, for the evangelist tells us expressly that in him this prophecy was fulfilled, Matt. xii. 17-21." },
    ],
    [
      { reference: "Deuteronomy 16:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Observe the month of Abib, and keep the passover unto the Lord thy God. Abib comprehended the latter part of our March and the beginning of April. Green ears of the barley, which were then full, were offered as first-fruits, on the second day of the passover." },
      { reference: "Isaiah 43:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This prophecy is not concerning Cyrus, and the redemption of the Jews by him, as some have thought; nor of Sennacherib and his army, and of their deliverance from him, as Kimchi and his father interpret it; but of the Christian church, and the state of it, when Jerusalem should be destroyed, as predicted in the preceding chapter." },
    ],
    [
      { reference: "Deuteronomy 17:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "No sacrifice of any sort, whether burnt offering, sin offering, or peace offering, was to have any blemish in it; typical of the unblemished and immaculate Lamb of God, who, being without sin, offered himself without spot to God, and so could take away the sins of others by the sacrifice of himself; see Leviticus 22:18, or any evilfavouredness." },
      { reference: "Isaiah 44:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Hear a word of comfort after so terrible a thunder crack. But there it is bare \"Jacob\" and \"Israel\" who are threatened; here it is \"Jacob my servant,\" and \"Israel whom I have chosen\"; it is \"Jeshurun,\" or the \"righteous nation,\" who are comforted." },
    ],
    [
      { reference: "Deuteronomy 18:1", author: "John Calvin", work: "Commentaries", text: "This chapter contains three principal heads; for first, God shews that there was no reason why the Israelites should be aggrieved at paying tithes to the Levites, and at remitting the first-fruits and other oblations to the priests, since this tribe was deprived of their inheritance." },
      { reference: "Isaiah 45:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Cyrus is called the Lord's anointed, not because he was anointed with material oil, as the kings of Israel and Judah were; but because he was appointed by the Lord to be a king, and was qualified by him for that office." },
    ],
    [
      { reference: "Deuteronomy 19:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "It was one of the precepts given to the sons of Noah that whoso sheddeth man's blood by man shall his blood be shed, that is, by the avenger of blood, Gen. ix. 6." },
      { reference: "Isaiah 46:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "GESENIUS identifies Bel with the planet Jupiter, which, with the planet Venus (under the name Astarte or Astaroth), was worshipped in the East as the god of fortune, the most propitious star to be born under (see on Isa 65:11)." },
    ],
    [
      { reference: "Deuteronomy 20:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The dragon sucketh out the blood of the elephant, and the weight of the falling elephant oppresseth the dragon, and so both perish." },
      { reference: "Isaiah 47:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "In these verses God by the prophet sends a messenger even to Babylon, like that of Jonah to Nineveh: \"The time is at hand when Babylon shall be destroyed.\"" },
    ],
    [
      { reference: "Deuteronomy 21:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The case supposed is that one is found slain, and it is not known who slew him, v. 1. The elders of the next city (that had a court of three and twenty in it) were to concern themselves about this matter." },
      { reference: "Isaiah 48:1", author: "John Calvin", work: "Commentaries", text: "The Prophet now addresses his discourse to the Jews; whom also he had chiefly in his eye, in the whole of the preceding chapter; for he was not sent to the Babylonians, but addresses them in such a manner as to wish that the Jews, to whom he had been especially appointed, should hear him." },
    ],
    [
      { reference: "Deuteronomy 22:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Thou shalt not see thy brother's ox or his sheep go astray, and hide thyself from them, &c.--\"Brother\" is a term of extensive application, comprehending persons of every description; not a relative, neighbor, or fellow countryman only, but any human being, known or unknown, a foreigner, and even an enemy (Exo 23:4)." },
      { reference: "Isaiah 49:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Listen, O isles, unto me; and hearken, ye people, from far. Understand it of Isaiah, but especially of Christ: for from hence to the end of this book, as the Jewish doctors also acknowledge, are visions and sermons set down concerning Christ’s twofold kingdom, viz., of patience and of power." },
    ],
    [
      { reference: "Deuteronomy 23:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "He that is wounded . . ., shall not enter into the congregation of the Lord--\"To enter into the congregation of the Lord\" means either admission to public honors and offices in the Church and State of Israel, or, in the case of foreigners, incorporation with that nation by marriage." },
      { reference: "Isaiah 50:1", author: "John Calvin", work: "Commentaries", text: "There are various interpretations of this passage, but very few of the commentators have understood the Prophet’s meaning. Speeches of this kind being universally current among them, the Lord demands that they shall produce the “bill of divorcement,” by means of which they may prove that they are free from blame and have been rejected without cause." },
    ],
    [
      { reference: "Deuteronomy 24:1", author: "John Calvin", work: "Commentaries", text: "Although what relates to divorce was granted in indulgence to the Jews, yet Christ pronounces that it was never in accordance with the Law, because it is directly repugnant to the first institution of God, from whence a perpetual and inviolable rule is to be sought." },
      { reference: "Isaiah 51:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Look unto the rock whence ye are hewn, and to the hole of the pit whence ye were digged. The word here used is of the same root with Nekebah, the female kind of all creatures." },
    ],
    [
      { reference: "Deuteronomy 25:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "If there be a controversy between men, and they come unto judgment, that the judges may judge them; then they shall justify the righteous, and condemn the wicked. The controversy is between two or more: and they come unto judgment; into a court of judicature, bring their cause thither: that the judges may judge them; who were never less than three; the great sanhedrim at Jerusalem consisted of seventy one, the lesser court was of twenty three, and the least of all three only." },
      { reference: "Isaiah 52:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "God's people had desired that God would awake and put on his strength, ch. li. 9. Let them awake from their distrust, look above them, look about them, look into the promises, look into the providences of God that were working for them, and let them raise their expectations of great things from God." },
    ],
    [
      { reference: "Deuteronomy 26:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Thou shalt take of the first of all the fruit of the earth--The Israelites in Canaan, being God's tenants-at-will, were required to give Him tribute in the form of first-fruits and tithes." },
      { reference: "Isaiah 53:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Who hath believed our report? The report is not what we hear, but what others hear from us; the doctrine of the Gospel, which is a report of the love, grace, and mercy of God in Christ; of Christ himself, his person, offices, obedience, sufferings, and death, and of free and full salvation by him." },
    ],
    [
      { reference: "Deuteronomy 27:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Moses, with the elders of Israel, commanded the people, saying. The seventy elders, at the head of whom was Moses, which made the great sanhedrim, or council of the nation; Moses having recited all the laws of God to the people, these joined with him in an exhortation to them to observe and obey them." },
      { reference: "Isaiah 54:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "O Church Christian, O Jerusalem that art above, the mother of us all, the purchase of Christ’s passion, to whom thou hast been a bloody spouse, an Aceldama or field of blood, he hath paid dear for thy fruitfulness." },
    ],
    [
      { reference: "Deuteronomy 28:20", author: "John Calvin", work: "Commentaries", text: "God here pronounces that all their undertakings should meet with ill success; for going out and coming in signifies their various actions, and the whole course of their life; and this is more clearly expressed in the next verse, where He denounces against them misfortune in all their affairs, in that God would confound and mar whatever they should undertake." },
      { reference: "Isaiah 55:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "These are the words not of the prophet, but of the Lord, as what follows throughout the chapter shows; and are directed to the Gentiles, as Aben Ezra thinks: and indeed their conversion is manifestly spoken of in it." },
    ],
    [
      { reference: "Deuteronomy 29:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Now that Moses had largely repeated the commands which the people were to observe as their part of the covenant, and the promises and threatenings which God would make good (according as they behaved themselves) as part of the covenant, the whole is here summed up in a federal transaction." },
      { reference: "Isaiah 56:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "John the Baptist preached similarly a return to righteousness, as needed to prepare men for Messiah's first coming (Luk 3:3, Luk 3:8-14)." },
    ],
    [
      { reference: "Deuteronomy 30:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Thou shalt call them to mind among all the nations, when thou hast made trial of both, and hast bought thy wit, as feeling by woeful experience what an evil and a bitter thing sin is, and how easily thou mightest have redeemed thine own sorrows by better obedience." },
      { reference: "Isaiah 57:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet, in the close of the foregoing chapter, had condemned the watchmen for their ignorance and sottishness; here he shows the general stupidity and senselessness of the people likewise." },
    ],
    [
      { reference: "Deuteronomy 31:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Loth to part (we say) bids oft farewell. Moses does so to the children of Israel: not because he was loth to go to God, but because he was loth to leave them, fearing that when he had left them they would leave God." },
      { reference: "Isaiah 58:1", author: "John Calvin", work: "Commentaries", text: "This chapter has been badly divided; for these words are connected with what goes before; and therefore, if we wish to understand the Prophet’s meaning, we ought to read them as if there had been no separation." },
    ],
    [
      { reference: "Deuteronomy 32:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Give ear, O ye heavens; . . . hear, O earth--The magnificence of the exordium, the grandeur of the theme, the frequent and sudden transitions, the elevated strain of the sentiments and language, entitle this song to be ranked amongst the noblest specimens of poetry to be found in the Scriptures." },
      { reference: "Isaiah 59:1", author: "John Calvin", work: "Commentaries", text: "This discourse closely resembles the preceding one; for, after having torn off the mask from hypocrites, who vainly boasted of themselves, and after having shown that the punishment inflicted on them was just, he now replies to other objections." },
    ],
    [
      { reference: "Deuteronomy 33:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Moses the man of God--This was a common designation of a prophet (Sa1 2:27; Sa1 9:6), and it is here applied to Moses, when, like Jacob, he was about to deliver ministerially before his death, a prophetic benediction to Israel." },
      { reference: "Isaiah 60:1", author: "John Calvin", work: "Commentaries", text: "The Prophet now shows what is the efficacy of that word of which he formerly spoke; for he raises up a prostrate and afflicted Church, and restores her to her brightness; and, because he represents the person of God, he now declares his authority." },
    ],
    [
      { reference: "Joshua 1:1", author: "John Calvin", work: "Commentaries", text: "The sanction given to Joshua’s appointment, as new leader by a renewed commission, was intended to indicate the continuance of his favor, and prevent the people from thinking themselves forsaken in consequence of the death of Moses." },
      { reference: "Isaiah 61:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Christ was anointed by his own blood sprinkled upon him at his circumcision, but especially at his Passion, which was another baptism." },
    ],
    [
      { reference: "Joshua 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Joshua had sent out of Shittim two men to spy secretly; this was done before the above order to depart: it is a tradition of the Jews, that they were Caleb and Phinehas; but they were not young men, as in Joshua 6:23; especially the former; nor is it probable that men of such rank and figure should be sent, but rather meaner persons." },
      { reference: "Isaiah 62:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "A prophet, as he is a seer, so he is a spokesman. This prophet resolves to perform that office faithfully, v. 1." },
    ],
  ],
  // July
  [
    [
      { reference: "Joshua 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Joshua rose early in the morning--On the day following that on which the spies had returned with their encouraging report. The camp was broken up in \"Shittim\" (the acacia groves), and removed to the eastern bank of the Jordan." },
      { reference: "Isaiah 63:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "These are not the words of the angels at the time of Christ's ascension to heaven; or of the people of Israel; but rather of the prophet, or of the church he represents; by whom this question is put, not concerning Michael the archangel returning from fighting the king of Persia, for what has Edom and Bozrah to do with Persia?" },
    ],
    [
      { reference: "Joshua 4:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter relates an order, that twelve men should take twelve stones out of the midst of Jordan, and carry them to the first place they lodged at as a memorial of their passage over it, Joshua 4:1; and how Joshua set up twelve other stones in the river itself, Joshua 4:9." },
      { reference: "Isaiah 64:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Oh that thou wouldst rend the heavens, that thou wouldst come down—that thou wouldst lie no longer hid there, as to some it may seem, but making thy way through all impediments and obstacles, thou wouldst powerfully appear for our help, as out of an engine." },
    ],
    [
      { reference: "Joshua 5:1", author: "John Calvin", work: "Commentaries", text: "The hearts of the kings of the Amorites were melted inasmuch as, destitute of counsel and strength, they did not bestir themselves, but in regard to contumacy they remained as hard-hearted as before." },
      { reference: "Isaiah 65:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "That this is a prophecy of the calling and conversion of the Gentiles is not to be doubted, since the Apostle Paul has quoted it, and applied it to that case, Romans 10:20 and is here mentioned as an aggravation of the sin of the Jews, in rejecting Christ, when the Gentiles received him." },
    ],
    [
      { reference: "Joshua 6:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now Jericho was straitly shut up--This verse is a parenthesis introduced to prepare the way for the directions given by the Captain of the Lord's host." },
      { reference: "Isaiah 66:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The Jews in the prophet's time, and afterwards in Christ's time, gloried much in the temple and promised themselves great things from it; to humble them therefore, and to shake their vain confidence, both the prophets and Christ foretold the ruin of the temple, that God would leave it and then it would soon be desolate." },
    ],
    [
      { reference: "Joshua 7:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "But the children of Israel committed a trespass in the accursed thing; all were involved because of the same body politic, and every man is bound to be his brother’s keeper, to see that the law be not only observed but preserved, since one sinner may destroy much good." },
      { reference: "Jeremiah 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here as much as it was thought fit we should know of the genealogy of this prophet and the chronology of this prophecy." },
    ],
    [
      { reference: "Joshua 8:1", author: "John Calvin", work: "Commentaries", text: "God, therefore, to inspire them with intrepidity on this expedition, promises that he will give them the city." },
      { reference: "Jeremiah 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. A command given to Jeremiah to go and carry a message from God to the inhabitants of Jerusalem. Note, It is good for ministers by faith and prayer to take out a fresh commission when they address themselves solemnly to any part of their work." },
    ],
    [
      { reference: "Joshua 9:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Some say the Girgashites are not here named, because that, of all the seven nations, they accepted of conditions; of peace; the rest, save only the Gibeonites, who were of the Hivites, stood it out to their utter destruction." },
      { reference: "Jeremiah 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "They say, If a man put away his wife, and she go from him, and become another man's, shall he return unto her again? The word rendered They say is rather, as Hebrew, \"saying,\" in agreement with \"the LORD\"; Jer 2:37 of last chapter . Shall he return unto her--will he take her back? It was unlawful to do so (Deu 24:1-4)." },
    ],
    [
      { reference: "Joshua 10:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Adoni-zedek--\"lord of righteousness\"--nearly synonymous with Melchizedek, \"king of righteousness.\" These names were common titles of the Jebusite kings. Inhabitants of Gibeon had made peace with Israel, and were among them--that is, the Israelites; had made an alliance with that people, and acknowledging their supremacy, were living on terms of friendly intercourse with them." },
      { reference: "Jeremiah 4:1", author: "John Calvin", work: "Commentaries", text: "The Prophet no doubt requires here from the people a sincere return to God, inasmuch as they had often pretended to confess their sins, and had given many signs of repentance, while they were acting deceitfully with him." },
    ],
    [
      { reference: "Joshua 11:1", author: "John Calvin", work: "Commentaries", text: "Had Jabin, with the confederates of whom mention is now made, openly declared himself the ally of the neighboring kings, a much more formidable war would have broken out against the Israelites, and greater solicitude and anxiety must have seized their minds." },
      { reference: "Jeremiah 5:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The primitive Christians called heathens pagans; because country people, living in pagis - that is, in hamlets and villages - were heathenish for most part, after that cities were converted, and had many good people in them; but Jerusalem here afforded not any one hardly." },
    ],
    [
      { reference: "Joshua 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now these are the kings of the land which the children of Israel smote and possessed in the days of Moses, as Jarchi remarks, and as it clearly appears from what follows: their land on the other side Jordan toward the rising of the sun, on the east of the land of Canaan, from the river Arnon unto the mount Hermon, and all the plain on the east." },
      { reference: "Jeremiah 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Let them be stirred up to stand upon their guard: Set up a sign of fire (that is, kindle the beacons) in Beth-haccerem, the house of the vineyard, which lay on a hill between Jerusalem and Tekoa." },
    ],
    [
      { reference: "Joshua 14:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "These are the countries which the children of Israel inherited in the land of Canaan--This chapter forms the introduction to an account of the allocation of the land west of Jordan, or Canaan proper, to the nine tribes and a half." },
      { reference: "Jeremiah 7:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The word that came to Jeremiah from the Lord, saying. The word of prophecy, as the Targum, is from the Lord, saying; this begins a new prophecy. This verse, and the beginning of the next, are wanting in the Septuagint version." },
    ],
    [
      { reference: "Joshua 16:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The lot of the children of Joseph fell—or, went out of the pot or urn; this being the next lot that was drawn to that of Judah, the government being Judah's, and the birthright Joseph's, 1 Chronicles 5:2; and by his children are here meant the tribe of Ephraim, and the tribe of Manasseh." },
      { reference: "Jeremiah 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The Chaldees shall not suffer the dead to rest in their graves, maxime propter ornamenta in sepulchris condita, chiefly for the treasure the Chaldees shall there look for." },
    ],
    [
      { reference: "Joshua 18:1", author: "John Calvin", work: "Commentaries", text: "Although with pious zeal they had attempted the casting of lots, yet the proceeding had been interrupted, as if victory behooved to precede the distribution which depended solely on the mouth of God." },
      { reference: "Jeremiah 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Oh that my head were waters, and mine eyes a fountain of tears. Or, as the Septuagint, Vulgate Latin, and Arabic versions. The prophet wishes that his head was turned and dissolved into water, and that tears might flow from his eyes as water issues out from a fountain." },
    ],
    [
      { reference: "Joshua 20:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Appoint out for you cities of refuge--(See Num. 35:9-28; Deu 19:1-13). The command here recorded was given on their going to occupy their allotted settlements." },
      { reference: "Jeremiah 10:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet Isaiah, when he prophesied of the captivity in Babylon, added warnings against idolatry and largely exposed the sottishness of idolaters, not only because the temptations in Babylon would be in danger of drawing the Jews there to idolatry, but because the afflictions in Babylon were designed to cure them of their idolatry." },
    ],
    [
      { reference: "Joshua 22:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then Joshua called the Reubenites, and the Gadites, and the half tribe of Manasseh. He called them that he might disband and dismiss them, with due commendation and remuneration, as became a noble general." },
      { reference: "Jeremiah 11:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet here, as prosecutor in God's name, draws up an indictment against the Jews for wilful disobedience to the commands of their rightful Sovereign." },
    ],
    [
      { reference: "Joshua 23:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "No mention at all is made of the place where this general assembly was held; some think it was at Timnath-serah, Joshua's own city, where he lived, and whence, being old, he could not well remove." },
      { reference: "Jeremiah 12:1", author: "John Calvin", work: "Commentaries", text: "The minds of the faithful, we know, have often been greatly tried and even shaken, on seeing all things happening successfully and prosperously to the despisers of God." },
    ],
    [
      { reference: "Joshua 24:1", author: "John Calvin", work: "Commentaries", text: "And Joshua gathered all the tribes of Israel to Shechem. He now explains more fully what he had before related more briefly; for it would not have been suitable to bring out the people twice to a strange place for the same cause. Therefore by the repetition the course of the narrative is continued." },
      { reference: "Jeremiah 13:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Go and get thee a linen girdle, and put it upon thy loins--expressing the close intimacy wherewith Jehovah had joined Israel and Judah to Him (Jer 13:11)." },
    ],
    [
      { reference: "Judges 1:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now after the death of Joshua--probably not a long period, for the Canaanites seem to have taken advantage of that event to attempt recovering their lost position, and the Israelites were obliged to renew the war." },
      { reference: "Jeremiah 14:1", author: "John Calvin", work: "Commentaries", text: "Though the Prophet does not distinctly express that what had not yet happened was divinely revealed to him, yet it may be easily gathered that it was a prophecy with reference to what was future." },
    ],
    [
      { reference: "Judges 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Besides the written word which they had before them to read, they often heard a word behind them, saying, This is the way, Isa. xxx. 21." },
      { reference: "Jeremiah 15:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This was in answer to Jeremiah's expostulations and entreaties, Jeremiah 14:19: Though Moses and Samuel stood before me; to pray before me, as the Targum; to make intercession for the people. Standing is a prayer gesture. The Jews say there is no standing but prayer, or that is meant when it is mentioned." },
    ],
    [
      { reference: "Judges 3:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now these are the nations which the Lord left to prove Israel by them; these are later mentioned, Judges 3:3; even as many of Israel as had not known all the wars of Canaan; those that Joshua, and the people of Israel under him, had with the Canaanites, when they first entered the land and subdued it." },
      { reference: "Jeremiah 16:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet is here for a sign to the people. They would not regard what he said; let it be tried whether they will regard what he does." },
    ],
    [
      { reference: "Judges 4:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The children of Israel again did evil in the sight of the Lord, when Ehud was dead--The removal of the zealous judge Ehud again left his infatuated countrymen without the restraint of religion." },
      { reference: "Jeremiah 17:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The sin of Judah is written with a pen of iron. A pen of iron means an iron tool, such as engravers use in working on hard matter: and with the point of a diamond; such as glaziers use in cutting their glass; though this is not the word used for a diamond in Exodus 28:18, this word is elsewhere translated an adamant, Ezekiel 3:9." },
    ],
    [
      { reference: "Judges 5:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Deborah is first mentioned, because she was, as Kimchi says, the root or foundation of the work, the chief person in it, both in the direction of the war, and in the composition of this song; and indeed, as Ben Gersom observes, she alone composed it, see Judges 5:7; and the verb is singular: \"then sang Deborah\"." },
      { reference: "Jeremiah 18:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The word which came to Jeremiah from the Lord, saying. This prophecy was to show the just punishment of the people for disobeying the precept concerning the Sabbath, and other of God’s commandments." },
    ],
    [
      { reference: "Judges 6:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After the death of Deborah and Barak, during whose life they kept to the pure worship of God, and who, perhaps, lived pretty near the close of the forty years' rest, or of the twenty years from their victory over Jabin." },
      { reference: "Jeremiah 19:1", author: "John Calvin", work: "Commentaries", text: "We see that the Prophet was sent by God to shew the people that there was no firmness in that state of which hypocrites boasted; for God, who had favored the people of Israel with singular benefits, did no less retain them in his own possession than the potter." },
    ],
    [
      { reference: "Judges 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. Gideon applies himself with all possible care and industry to do the part of a good general, in leading on the hosts of Israel against the Midianites (v. 1): He rose up early, as one whose heart was upon his business, and who was afraid of losing time." },
      { reference: "Jeremiah 20:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Jeremiah was incarcerated by Pashur, the principal officer of the temple, for prophesying within its precincts; his renewed predictions against the city, &c., followed on his liberation." },
    ],
    [
      { reference: "Judges 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Nay, why have you served me thus? might Gideon for better cause have said: and how is it that you came no sooner to mine assistance in so common a cause?" },
      { reference: "Jeremiah 21:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. A very humble decent message which king Zedekiah, when he was in distress, sent to Jeremiah the prophet. The distress which king Zedekiah was now in: Nebuchadrezzar made war upon him, not only invaded the land, but besieged the city, and had now actually invested it." },
    ],
    [
      { reference: "Judges 9:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We are here told by what arts Abimelech got into authority, and made himself great. Shechem was a city in the tribe of Ephraim, of great note. Joshua had held his last assembly there. If that city would but appear for him, and set him up, he thought it would go far in his favour." },
      { reference: "Jeremiah 22:1", author: "John Calvin", work: "Commentaries", text: "The Prophet is again bidden to reprove the king and his counsellors; but the exhortation is at the same time extended to the whole people." },
    ],
    [
      { reference: "Judges 10:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "After Abimelech there arose to defend Israel, Tola--that is, \"to save.\" Deliverance was necessary as well from intestine usurpation as from foreign aggression." },
      { reference: "Jeremiah 23:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet promises the restoration of the Church; but he reminds hypocrites that there was no reason for them on that account to flatter themselves, especially the king, his councillors, and the priests." },
    ],
    [
      { reference: "Judges 11:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now Jephthah the Gileadite was a mighty man of valour, and he was the son of an harlot--a concubine, or foreigner; implying an inferior sort of marriage prevalent in Eastern countries. Whatever dishonor might attach to his birth, his own high and energetic character rendered him early a person of note." },
      { reference: "Jeremiah 24:1", author: "John Calvin", work: "Commentaries", text: "The meaning of this vision is, that there was no reason for the ungodly to flatter themselves if they continued in their wickedness, though God did bear with them for a time." },
    ],
    [
      { reference: "Judges 12:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And the men of Ephraim gathered themselves together. Heb., Were called; sc., by Jephthah, as Jdg 12:2, but came too late. Toward Mizpeh of Gilead; called the wood of Ephraim, from the slaughter of these Ephraimites there, as it is likely, and afterwards Iturea, and Trachoniti, that is, Rough and Rocky." },
      { reference: "Jeremiah 25:1", author: "John Calvin", work: "Commentaries", text: "The prophecy related now is that which Jeremiah was bidden to proclaim in the fourth year of Jehoiakim; and he reigned, as we shall hereafter see, eleven years." },
    ],
    [
      { reference: "Judges 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Committed idolatry, which was the evil they were prone unto, and were frequently guilty of: and the Lord delivered them into the hands of the Philistines forty years: which according to Josephus are to be reckoned from the death of the last judge, and the time of Samson's birth." },
      { reference: "Jeremiah 26:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the sermon that Jeremiah preached, which gave such offence that he was in danger of losing his life for it." },
    ],
    [
      { reference: "Judges 14:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "And Samson went down to Timnath, and saw a woman in Timnath of the daughters of the Philistines; and he came up, and told his father and his mother, and said, I have seen a woman in Timnath of the daughters of the Philistines: now therefore get her for me to wife--In the East parents did, and do in many cases still, negotiate the marriage alliances for their sons." },
      { reference: "Jeremiah 27:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This is the same date with the prophecy of the preceding chapter and some think that this verse should conclude that, as belonging to it; and by which they would reconcile a difficulty that arises here." },
    ],
  ],
  // August
  [
    [
      { reference: "Judges 15:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "But it came to pass within a while after—or, after days, a year after (the same phrase as in Judges 14:8)—in the time of wheat harvest, which began at Pentecost, as barley harvest did at the passover; this circumstance is mentioned for the sake of the following piece of history: that Samson visited his wife with a kid." },
      { reference: "Jeremiah 28:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Hananiah was a priest, as he seemeth to have been by his country, Gibeon, and a prophet he taketh upon him to be, preacheth pleasing things through flattery, and for filthy lucre likely." },
    ],
    [
      { reference: "Judges 16:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then went Samson to Gaza. Gaza was one of the five principalities of the Philistines, which was ten miles from Ashkelon, as Sandys says; who also describes it as standing upon an hill environed with valleys, and these again well nigh enclosed with hills, most of them planted with all sorts of delicate fruits." },
      { reference: "Jeremiah 29:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet begins a new discourse, even that he not only cried out constantly at Jerusalem, that the Jews who still remained there should repent, but that he also mitigated the grief of the exiles, and exhorted them to entertain the hope of returning, provided they patiently endured the chastisement allotted to them." },
    ],
    [
      { reference: "Judges 17:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The old woman had hoarded, with long scraping and saving, a great sum of money, 1100 pieces of silver. The young man had a family of children grown up, for he had one of age to be a priest, v. 5." },
      { reference: "Jeremiah 30:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Write thee all the words that I have spoken unto thee in a book. After the destruction of Jerusalem Jeremiah is not ordered as heretofore to speak, but to write the succeeding prophecy (Jer 30:4, &c.), so as thereby it might be read by his countrymen wheresoever they might be in their dispersion." },
    ],
    [
      { reference: "Judges 18:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "All their inheritance had not fallen unto them. This was because the Amorites were too hard for them, and detained it. See Jdg 1:34, with Jos 19:47, where this expedition is briefly set down, by anticipation." },
      { reference: "Jeremiah 32:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "It appears by the date of this chapter that we are now coming very nigh to that fatal year which completed the desolations of Judah and Jerusalem by the Chaldeans." },
    ],
    [
      { reference: "Judges 19:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The domestic affairs of this Levite would not have been related thus largely but to make way for the following story of the injuries done him, in which the whole nation interested themselves." },
      { reference: "Jeremiah 33:1", author: "John Calvin", work: "Commentaries", text: "This prophecy refers to the same subject; nor was it to be wondered at, that God spoke so much of the same thing, for it was necessary to render the Jews inexcusable, as they always pretended ignorance, except God made frequent repetitions." },
    ],
    [
      { reference: "Judges 20:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "At Mizpeh there was, they say, an oratory or synagogue; and that here was the first beginning of synagogues, which were as chapels of ease to the tabernacle or temple." },
      { reference: "Jeremiah 34:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Jerusalem and . . . all the cities thereof--(see on Jer 19:15). It was amazing blindness in the king, that, in such a desperate position, he should reject admonition." },
    ],
    [
      { reference: "Judges 21:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The men of Israel expressed their feelings on the occasion by a public and solemn service of expiation at the house of God." },
      { reference: "Jeremiah 35:1", author: "John Calvin", work: "Commentaries", text: "It must be first observed, that the order of time in which the prophecies were written has not been retained. In history the regular succession of days and years ought to be preserved, but in prophetic writings this is not so necessary, as I have already reminded you." },
    ],
    [
      { reference: "Ruth 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The Book of Ruth is so called, like the Book of Esther, not because these thrice worthy women - in whom, besides their sex, there was nothing woman like or weak - were the authors of those books, but because they are the subject matter of them." },
      { reference: "Jeremiah 36:1", author: "John Calvin", work: "Commentaries", text: "And so it happened: the king, being instantly filled with indignation, ordered Jeremiah and Baruch to be taken, that they might be put to death; but they were hidden and protected through God’s favor." },
    ],
    [
      { reference: "Ruth 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Naomi had a kinsman of her husband's, a mighty man of wealth, of the family of Elimelech; and his name was Boaz. Boaz was her kinsman by her husband's side, who now lived at Bethlehem; and yet it does not appear that Naomi made any application to him for assistance in her circumstances, though well known to her, as the word used signifies." },
      { reference: "Jeremiah 37:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Zedekiah succeeded Coniah, or Jeconiah, and, though he saw in his predecessor the fatal consequences of contemning the word of God, yet he did not take warning, nor give any more regard to it than others had done before him." },
    ],
    [
      { reference: "Ruth 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Boaz winnoweth barley to-night in the threshing-floor--The winnowing process is performed by throwing up the grain, after being trodden down, against the wind with a shovel." },
      { reference: "Jeremiah 38:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Shephatiah the son of Mattan, and Gedaliah the son of Pashur, and Jucal the son of Shelemiah, and Pashur the son of Malchiah, heard the words that Jeremiah had spoken unto all the people. Of these two persons we nowhere else read. Some think that Pashur, whose son Gedaliah was, is the same as is mentioned Jeremiah 20:1; which is not likely, since he was a priest, and this son a prince: and Jucal the son of Shelemiah, and Pashur the son of Malchiah." },
    ],
    [
      { reference: "1 Samuel 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Samuel was in the number of those few in Scripture, that lived and died with glory. His birth, life, and acts take up a great part of this book, which seemeth to have been written by some disciple of his, who, in honour of his master, called it by his name." },
      { reference: "Jeremiah 39:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the ninth year of Zedekiah king of Judah, in the tenth month, came Nebuchadrezzar king of Babylon and all his army against Jerusalem, and they besieged it. The tenth month is Tebet, which answers to part of our December, and part of January; so that it was in the winter season the siege of Jerusalem began." },
    ],
    [
      { reference: "1 Samuel 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Hannah prayed and said. She had prayed before, but that was mental, this vocal; she had prayed and was answered, and had what she prayed for, and now she gives thanks for it; and thanksgiving is one kind of prayer, or a part of it; see 1 Timothy 2:1, wherefore though what follows is a song, it was expressed in prayer." },
      { reference: "Jeremiah 40:1", author: "John Calvin", work: "Commentaries", text: "Here Jeremiah pursues more at large what he had briefly touched upon before; for the Hebrews were wont, in a few words, to state the substance of the whole, and then to explain more diffusely what, they had briefly said." },
    ],
    [
      { reference: "1 Samuel 3:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "It was an aggravation of the wickedness of Eli's sons that the child Samuel shamed them. Let those that are young be humble and diligent, which they will find the surest way to preferment." },
      { reference: "Jeremiah 41:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "And Ishmael the son of Nethaniah came unto Gedaliah the son of Ahikam to Mizpah; and there they did eat bread together--Ishmael murdered Gedaliah, by whom he was hospitably received, in violation of the sacred right of hospitality (Psa 41:9)." },
    ],
    [
      { reference: "1 Samuel 4:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And the word of Samuel came to all Israel. It was commonly noised and noticed what Samuel had foretold against Eli and the whole people; and it happened accordingly, because they prepared not to meet the Lord with entreaties of peace, as afterwards they did, when once and again they had paid for their learning." },
      { reference: "Jeremiah 42:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have reason to wonder how Jeremiah the prophet escaped the sword of Ishmael; it seems he did escape, and it was not the first time that the Lord hid him." },
    ],
    [
      { reference: "1 Samuel 5:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The Philistines' triumph over the ark, which they were the more pleased, the more proud, to be now masters of, because before the battle they were possessed with a great fear of it, ch. iv. 7." },
      { reference: "Jeremiah 43:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet proceeds with the remaining part of the narrative. He says that the whole people obstinately persevered in their wicked design, so that he effected nothing by his warning and protest." },
    ],
    [
      { reference: "1 Samuel 7:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And the men of Kirjathjearim came, and fetched up the ark of the Lord. Notwithstanding the recent slaughter at Bethshemesh, Aliorum perditio horum erat cautio: they had seen their neighbours shipwrecked, and would look better therefore to their own tackling." },
      { reference: "Jeremiah 44:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Migdol means a tower—a city east of Egypt, towards the Red Sea (Exo 14:2; Num 33:7)." },
    ],
    [
      { reference: "1 Samuel 9:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Kish, a Benjamite, was a mighty man of power--that is, of great wealth and substance. The family was of high consideration in the tribe of Benjamin, and therefore Saul's words must be set down among the common forms of affected humility, which Oriental people are wont to use." },
      { reference: "Jeremiah 46:1", author: "John Calvin", work: "Commentaries", text: "The order of time is not everywhere observed; as I have said, the prophecies respecting heathen nations have been separated, though as to time Jeremiah had predicted what afterwards happened." },
    ],
    [
      { reference: "1 Samuel 10:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then Samuel took a vial of oil. It was not a horn, as when David and his posterity were anointed, but a vial made of earth, or glass; brittle matter, to signify, say some, the short continuance of his kingdom." },
      { reference: "Jeremiah 47:1", author: "John Calvin", work: "Commentaries", text: "Jeremiah prophesies here against the Philistines, who were enemies to the Israelites, and had contrived against them many cruel and unjust things." },
    ],
    [
      { reference: "1 Samuel 11:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter relates the distress the inhabitants of Jabeshgilead were in on account of the Ammonites, 1 Samuel 11:1 upon which they sent messengers to Saul, whose spirit was immediately stirred up to help them, 1 Samuel 11:4, and prepared for it, and came up soon enough for their relief, and slew their enemies, 1 Samuel 11:7." },
      { reference: "Jeremiah 48:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The instruments of it are spoilers: Spoilers shall come (v. 8), with a sword, a sword that shall pursue them (v. 2)." },
    ],
    [
      { reference: "1 Samuel 12:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Samuel said unto all Israel--This public address was made after the solemn re-instalment of Saul, and before the convention at Gilgal separated." },
      { reference: "Jeremiah 49:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Concerning the Ammonites, thus saith the Lord. The words may mean to the Ammonites or against them; it will bear to be rendered either way, and all is true; for what is said by the Lord, as follows, is concerning them, their sins, and their punishment, and is directed to them, and is a threatening against them: hath Israel no sons? hath he no heir?" },
    ],
    [
      { reference: "1 Samuel 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter relates how Saul disposed of his army, 1 Samuel 13:1 that Jonathan his son smote a garrison of Philistines, which provoked them to come out with a large army against them, to the great terror of the Israelites, many of whom fled to secret places, and to distant parts, 1 Samuel 13:3, that Saul tarried at Gilgal waiting for Samuel." },
      { reference: "Jeremiah 50:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The word that the Lord spake against Babylon, and against the land of the Chaldeans by Jeremiah the prophet. Babylon was built by Nimrod, as Nineveh was afterwards by his nephew Ninus. Of the greatness of this city, besides what we read in holy writ, much may be read in Herodotus and Pliny." },
    ],
    [
      { reference: "1 Samuel 14:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now it came to pass upon a day. This was at a certain time, a little after the garrison of the Philistines had made the movement (1 Samuel 13:23), and it is not to be taken strictly for the day time; for it is probable it was in the night that the following proposal was made, and began to be carried into execution." },
      { reference: "Jeremiah 51:1", author: "John Calvin", work: "Commentaries", text: "Behold, he says, I will raise up a destroying wind against the Chaldeans. The similitude of wind is very appropriate, for God thus briefly reminded them how easy it was for him to destroy the whole world even by a single blast." },
    ],
    [
      { reference: "1 Samuel 15:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Samuel also said unto Saul, The Lord sent me to anoint thee . . .: now therefore hearken thou unto . . . the Lord--Several years had been passed in successful military operations against troublesome neighbors." },
      { reference: "Jeremiah 52:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Note, Those that are banished from God's ordinances have reason to complain that they are in some degree cast out of his presence; yet none are cast out from God's gracious presence but those that by sin have first thrown themselves out of it." },
    ],
    [
      { reference: "1 Samuel 16:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Mourn he might, but it was too long that he mourned. Est modus in rebus: It is not fit to wash stables with sweet water." },
      { reference: "Lamentations 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Those that have any disposition to weep with those that weep, one would think, should scarcely be able to refrain from tears at the reading of these verses, so very pathetic are the lamentations here." },
    ],
    [
      { reference: "1 Samuel 17:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "It was not long ago that the Philistines were soundly beaten, and put to the worse, before Israel, and they would have been totally routed if Saul's rashness had not prevented; but here we have them making head again." },
      { reference: "Lamentations 2:1", author: "John Calvin", work: "Commentaries", text: "The Prophet again exclaims in wonder, that an incredible thing had happened, which was like a prodigy; for at the first sight it seemed very unreasonable, that a people whom God had not only received into favor, but with whom he had made a perpetual covenant, should thus be forsaken by him." },
    ],
    [
      { reference: "1 Samuel 18:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "No doubt but David spake much more than is here expressed, abasing himself, and exalting God, as sole Author of the victory over Goliath, &c." },
      { reference: "Lamentations 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "I am the man that hath seen affliction by the rod of his wrath. Seen affliction--his own in the dungeon of Malchiah (Jer 38:6); that of his countrymen also in the siege. Both were types of that of Christ." },
    ],
    [
      { reference: "1 Samuel 19:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Saul spake to Jonathan his son, and to all his servants, that they should kill David--The murderous design he had secretly cherished he now reveals to a few of his intimate friends." },
      { reference: "Lamentations 4:1", author: "John Calvin", work: "Commentaries", text: "Here Jeremiah, following the order of the alphabet the fourth time, deplores the ruin of the city, and the destruction of the priesthood and of the kingdom." },
    ],
    [
      { reference: "1 Samuel 20:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. David makes a representation to Jonathan of his present troubles. While Saul lay bound by his trance at Naioth David escaped to the court, and got to speak with Jonathan." },
      { reference: "Lamentations 5:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter is called, in some Greek copies, and in the Vulgate Latin, Syriac, and Arabic versions, \"the prayer of Jeremiah\". Cocceius interprets the whole of the state of the Christian church after the last destruction of Jerusalem; and of what happened to the disciples of Christ in the first times of the Gospel." },
    ],
    [
      { reference: "1 Samuel 21:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then came David to Nob, to Ahimelech the priest. Ahimelech was the high priest, as Abarbinel rightly calls him; he was the brother of Ahijah, the son of Ahitub, who being dead he succeeded him; though some say he was the same; see 1 Samuel 14:3." },
      { reference: "Ezekiel 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The circumstances of the vision which Ezekiel saw, and in which he received his commission and instructions, are here very particularly set down, that the narrative may appear to be authentic and not romantic." },
    ],
    [
      { reference: "1 Samuel 23:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Then they told David--rather, \"now they had told\"; for this information had reached him previous to his hearing (Sa1 23:6) of the Nob tragedy." },
      { reference: "Ezekiel 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And he said unto me, Son of man, stand upon thy feet, and I will speak unto thee. The glorious Person who sat upon the throne, whose appearance is described in the latter part of the preceding chapter, called Ezekiel son of man; as he was to be the one that spake unto him; and so it may denote relation, affection, and familiarity; or otherwise it is expressive of humiliation; of the frail, mean, and low estate of man, through the fall, Psalms 8:4." },
    ],
    [
      { reference: "1 Samuel 24:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And it came to pass, when Saul was returned from following the Philistines. Having, as it should seem, got the victory over them, and driven them out of his country, and pursued them to their own, it was told him, saying, behold, David is in the wilderness of Engedi; in the strong holds of it, the high rocks and mountains in it, 1 Samuel 23:29." },
      { reference: "Ezekiel 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Eat this roll or volume, without equivocation, or so much as questioning; yield simple obedience to the heavenly vision." },
    ],
  ],
  // September
  [
    [
      { reference: "1 Samuel 25:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Samuel died. This happened in the interval, when Saul and David were parted, and before they saw each other again. According to the Jewish chronology, Samuel died four months before Saul; but other Jewish writers say he died seven months before; Abarbinel thinks it was a year or two before." },
      { reference: "Ezekiel 4:1", author: "John Calvin", work: "Commentaries", text: "Here God begins to speak more openly by means of his servant, and not to speak only, but to signify by an outward symbol what he wishes to be uttered by his mouth." },
    ],
    [
      { reference: "1 Samuel 26:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Saul gets information of David's movements and acts offensively. The Ziphites came to him and told him where David now was, in the same place where he was when they formerly betrayed him, ch. xxiii. 19." },
      { reference: "Ezekiel 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "And thou, son of man, take thee a sharp knife, take thee a barber's razor. The knife and razor mean the sword of the foe (compare Isa 7:20). This vision implies even severer judgments than the Egyptian afflictions foreshadowed in the former, for their guilt was greater than that of their forefathers." },
    ],
    [
      { reference: "1 Samuel 27:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And David said in his heart. David was not well ballasted with grace, but tossed about with unbelief, whilst he consulted not with God as formerly, but with carnal reason, an evil counsellor, and with the rest of his company, as Josephus telleth us, to the scandal of the weak, and scorn of the wicked, besides his own singular disadvantage." },
      { reference: "Ezekiel 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here, I. The prophecy is directed to the mountains of Israel (v. 1, 2); the prophet must set his face towards them." },
    ],
    [
      { reference: "1 Samuel 28:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The design of the Philistines against Israel. They resolved to fight them, v. 1. The expectation Achish had of assistance from David in this war, and the encouragement David gave him to expect it: \"Thou shalt go with me to battle,\" says Achish." },
      { reference: "Ezekiel 7:1", author: "John Calvin", work: "Commentaries", text: "Ezekiel seems here too verbose; for he repeats the same sentiments almost in the same words. Besides, when Ezekiel testifies that he was sent by God, and afterwards returns and affirms that he brings new commands, this was more effectual to influence their minds." },
    ],
    [
      { reference: "1 Samuel 29:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now the Philistines gathered together all their armies to Aphek. Aphek was in the tribe of Issachar (Jos 12:8), and in the plain of Esdraelon." },
      { reference: "Ezekiel 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Ezekiel had here a mighty impulse of the Spirit, which fell upon him quasi fulgur efficax et penetrans, as lightning." },
    ],
    [
      { reference: "1 Samuel 31:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now the Philistines fought against Israel--In a regular engagement, in which the two armies met (Sa1 28:1-4), the Israelites were forced to give way, being annoyed by the arrows of the enemy, which, destroying them at a distance before they came to close combat, threw them into panic and disorder." },
      { reference: "Ezekiel 9:1", author: "John Calvin", work: "Commentaries", text: "Now the manner of that vengeance which was lately mentioned is expressed. Hence the Prophet says, God exclaimed, so that his command reached to the Chaldeans, who were to be executors of his vengeance, and therefore the imperative mood pleases me better, approach ye therefore." },
    ],
    [
      { reference: "2 Samuel 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Now it came to pass after the death of Saul. Heb., And it came to pass: for the history is here continued by some of Samuel’s disciples, and, as some gather from 1Ch 29:29, by Gad and Nathan." },
      { reference: "Ezekiel 10:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet relates another vision which has a great likeness to the first which he related to us in the first chapter, but it has another object, as we shall soon see." },
    ],
    [
      { reference: "2 Samuel 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After David had heard of the death of Saul and Jonathan, and made a lamentation over them, perhaps the next day; since David and his men are only said to mourn, and weep, and fast till even, 2 Samuel 1:10; that David inquired of the Lord." },
      { reference: "Ezekiel 11:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "See how obsequious the prophet was to the Spirit's orders and how observant of all the discoveries that were made to him." },
    ],
    [
      { reference: "2 Samuel 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "There was long war between the house of Saul and the house of David--The rival parties had varying success, but David's interest steadily increased; less, however, by the fortunes of war, than a growing adherence to him as the divinely designated king." },
      { reference: "Ezekiel 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The word of the Lord also came unto me, saying. The word of prophecy, as the Targum; the vision of the cherubim being over, this, very likely, immediately followed upon the former; though the exact time of the prophecy cannot be fixed, because the date is not given; it must be between the sixth month of the sixth year of Jehoiachin's captivity, Ezekiel 8:1." },
    ],
    [
      { reference: "2 Samuel 4:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Carnal confidence endeth in confusion: when trust in God is never at an utter loss." },
      { reference: "Ezekiel 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Giving orders to prophesy against the false prophets and prophetesses, which were either in the land of Israel, of whom the prophet had notice; or rather who were among the captives in Babylon, where Ezekiel now." },
    ],
    [
      { reference: "2 Samuel 6:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Again, David gathered together all the chosen men of Israel. This was done by the advice of his officers, 1 Chronicles 13:1; the word \"again\" refers either to the gathering of them when they made him king in Hebron, as the Jewish writers generally observe; but then they gathered themselves, and not David: or rather to his gathering them to fight the Philistines a little while ago." },
      { reference: "Ezekiel 14:1", author: "John Calvin", work: "Commentaries", text: "Here Ezekiel relates an event worthy of notice. For this was not a mere vision, but a real transaction, since some of the elders of Israel came to him for the sake of consultation." },
    ],
    [
      { reference: "2 Samuel 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "David sat in his house (v. 1), quiet and undisturbed, having no occasion to take the field: The Lord had given him rest round about, from all those that were enemies to his settlement in the throne, and he set himself to enjoy that rest." },
      { reference: "Ezekiel 15:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Other trees yield useful timber, but vine-wood is soft, brittle, crooked, and seldom large; not so much as a \"pin\" (the large wooden peg used inside houses in the East to hang household articles on, Isa 22:23-25) can be made of it." },
    ],
    [
      { reference: "2 Samuel 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Out of action he would not be; but seeing he might not build God a house, he would, by subduing his enemies on all hands, provide for his son Solomon both peace - the daughter of war - and spoils for materials great store." },
      { reference: "Ezekiel 16:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Jeremiah wrote to the captives for their consolation, which was the thing they needed; Ezekiel here is directed to write to the inhabitants of Jerusalem for their conviction and humiliation, which was the thing they needed." },
    ],
    [
      { reference: "2 Samuel 10:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The great respect David paid to his neighbour, the king of the Ammonites. The inducement to it was some kindness he had formerly received from Nahash the deceased king." },
      { reference: "Ezekiel 17:1", author: "John Calvin", work: "Commentaries", text: "In this chapter the Prophet shows that the Jews were utterly foolish in thinking themselves safe, since they had God as their adversary." },
    ],
    [
      { reference: "2 Samuel 11:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And it came to pass, after the year was expired. Heb., At the return of the year: Namque in se sua per vestigia volvitur annus. This year was David’s seventh climacterical, the forty-ninth of his age, as is generally held, and the nineteenth of his reign, to him a woeful year, because, left to himself, he \"fell into temptation and a snare, and many foolish and hurtful lusts,\" &c." },
      { reference: "Ezekiel 18:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Fathers . . . eaten sour grapes, . . . children's teeth . . . set on edge--Their unbelieving calumnies on God's justice had become so common as to have assumed a proverbial form." },
    ],
    [
      { reference: "2 Samuel 12:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The Lord sent Nathan unto David--The use of parables is a favorite style of speaking among Oriental people, especially in the conveyance of unwelcome truth." },
      { reference: "Ezekiel 19:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet, under the image of a lion, informs us that whatever evils happened to the Israelites could not be imputed to others." },
    ],
    [
      { reference: "2 Samuel 13:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "God’s justice, which seemed to sleep, now beginneth to show itself in the punishment of David’s foul offences. By Maacah, the daughter of Talmai, king of Geshur, whom, say the Rabbins, David had taken prisoner, and knew her before she was proselyted." },
      { reference: "Ezekiel 20:1", author: "John Calvin", work: "Commentaries", text: "Here he does not narrate a vision but an event which really happened. It is a simple historical narrative, that some of the elders of Israel were chosen to interrogate him." },
    ],
    [
      { reference: "2 Samuel 14:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now Joab the son of Zeruiah, the general of David's army, perceived that the king's heart was towards Absalom; and he longed to have him returned, though he knew not how to bring it about with credit to himself, his crime being so foul, and worthy of death." },
      { reference: "Ezekiel 21:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "All men shall be rendered inexcusable at God's bar and every mouth shall be stopped. Note, He that speaks with tongues should pray that he may interpret, 1 Cor. xiv. 13. When we speak to people about their souls we should study plainness, and express ourselves as we may be the best understood." },
    ],
    [
      { reference: "2 Samuel 15:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Absalom prepared him chariots and horses, and fifty men to run before him--This was assuming the state and equipage of a prince." },
      { reference: "Ezekiel 22:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In this chapter a catalogue or list of the sins of the Jews is given; a comparison of them to dross is made, and they are dealt with accordingly; and a complaint is lodged against all ranks and orders of men for their sins; on account of which, there being no intercessor for them, they are threatened with captivity and destruction." },
    ],
    [
      { reference: "2 Samuel 16:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Ziba met David with a couple of asses saddled. His master Mephibosheth could not get him to saddle one ass for him to go along with David, for he had a design by false accusation, to wrest his land from him, as also he did; furnishing, meanwhile, this rich present out of Mephibosheth’s means; which it is likely he made bold with for his own advantage." },
      { reference: "Ezekiel 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In this chapter the idolatries of Israel and Judah are represented under the metaphor of two harlots, and their lewdness. These harlots are described by their descent; by the place and time in which they committed their whoredoms." },
    ],
    [
      { reference: "2 Samuel 17:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Moreover Ahithophel said unto Absalom--The recommendation to take prompt and decisive measures before the royalist forces could be collected and arranged, evinced the deep political sagacity of this councillor." },
      { reference: "Ezekiel 24:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The notice God gives to Ezekiel in Babylon of Nebuchadnezzar's laying siege to Jerusalem, just at the time when he was doing it (v. 2): \"Son of man, take notice, the king of Babylon, who is now abroad with his army, thou knowest not where, set himself against Jerusalem this same day.\"" },
    ],
    [
      { reference: "2 Samuel 18:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We are not told which way David raised an army here, or what reinforcements were sent him; many, it is likely, from all the coasts of Israel, at least from the neighbouring tribes, came in to his assistance, so that, by degrees, he was able to make head against Absalom, as Ahithophel foresaw." },
      { reference: "Ezekiel 25:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Ammon, descended from Lot, held the region east of Jordan, separated from the Amorites on the north by the river Jabbok, and from Moab on the south by the Arnon." },
    ],
    [
      { reference: "2 Samuel 19:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Soon after the messengers had brought the news of the defeat and death of Absalom to the court of Mahanaim, Joab and his victorious army followed, to grace the king's triumphs and receive his further orders." },
      { reference: "Ezekiel 26:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And it came to pass in the eleventh year, in the first day of the month, that the word of the Lord came unto me, saying. This was in the eleventh year of Jehoiachin's captivity and Zedekiah's reign, the same year that Jerusalem was taken: in the first day of the month; but what month is not mentioned; some have thought the first month, and so it was the first day of the year; others the fourth, the same in which the city of Jerusalem was taken." },
    ],
    [
      { reference: "2 Samuel 20:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And there happened to be there a man of Belial, whose name was Sheba, the son of Bichri, a Benjamite. As all places are full of such beautefeaus and Belialists: so is hell too. God permitted, and the devil instigated this fellow to stir up this rebellion for a further correction to David; and, as some think, for his late unjust dealing with Mephibosheth." },
      { reference: "Ezekiel 27:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now, thou son of man, take up a lamentation for Tyrus--a funeral dirge, eulogizing her great attributes, to make the contrast the greater between her former and her latter state." },
    ],
    [
      { reference: "2 Samuel 21:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Fools look only who stands on the next stair or step; but Jacob, when he saw the angels ascending and descending, he inquired who stood on the top of the ladder and sent them to and fro." },
      { reference: "Ezekiel 28:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Son of man, say unto the prince of Tyrus, Thus saith the Lord God; Because thine heart is lifted up. The word Because is repeated resumptively in Eze 28:6; the apodosis begins at Eze 28:7." },
    ],
    [
      { reference: "2 Samuel 22:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter contains a song or psalm, the same with the eighteenth psalm. According to Jarchi, it was composed by David in his old age, and, as Kimchi says, at the end or close of his days; but Abarbinel is of opinion that it was written in his youthful time, in the midst of his troubles, and was sung by him as often as he had a deliverance from any." },
      { reference: "Ezekiel 29:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Nebuchadnezzar's gaining Egypt was the reward of his service against Tyre; and therefore the prophecy against Tyre is put first, that we may the better observe that. But particular notice must be taken of this, that the first prophecy against Egypt was just at the time when the king of Egypt was coming to relieve Jerusalem and raise the siege (Jer. xxxvii. 5), but did not answer the expectations of the Jews from them." },
    ],
    [
      { reference: "2 Samuel 23:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the last will and testament of king David, or a codicil annexed to it, after he had settled the crown upon Solomon and his treasures upon the temple which was to be built." },
      { reference: "Ezekiel 30:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Whether this prophecy was delivered about the time of that in the former part of the preceding chapter, namely, in the tenth year, tenth month, and twelfth day of it; or whether about the time that was which is recorded in the latter part of the chapter, in the seven and twentieth year of Jehoiachin's captivity, is not easy to say." },
    ],
    [
      { reference: "2 Samuel 24:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And again the anger of the Lord was kindled against Israel. It had been kindled, and appeared before in sending a three years' famine among them for Saul's ill usage of the Gibeonites, 2 Samuel 21:1; and now it broke forth again, either for some secret sins committed, as Kimchi suggests, or for the rebellion of Absalom, and the insurrection of Sheba, in which multitudes of them joined; so Abarbinel." },
      { reference: "Ezekiel 31:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "This prophecy bears date the month before Jerusalem was taken, as that in the close of the foregoing chapter about four months before." },
    ],
    [
      { reference: "1 Kings 1:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now king David was old--He was in the seventieth year of his age (Sa2 5:4-5). But the wear and tear of a military life, bodily fatigue, and mental care, had prematurely, if we may say it, exhausted the energies of David's strong constitution (Sa1 16:12)." },
      { reference: "Ezekiel 32:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And it came to pass in the twelfth year, in the twelfth month, in the first day of the month, that the word of the Lord came unto me, saying. This was in the twelfth year of Jeconiah's captivity, above a year and a half after the taking of Jerusalem; the Syriac version reads in the eleventh year: in the twelfth month, in the first day of the month; the month Adar, which answers to part of our February, and part of March; the Septuagint version reads it the tenth month." },
    ],
    [
      { reference: "1 Kings 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now the days of David drew nigh that he should die; and he charged Solomon his son, saying. The number of his days was fixed and determined by the Lord, Job 14:5; and it might be perceived as drawing nigh, both by himself and others, through the growing infirmities of old age, decline of nature, and various symptoms of an approaching dissolution which were upon him; see Genesis 47:29. Abarbinel observes, that he is called only David, not King David." },
      { reference: "Ezekiel 33:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Again the word of the Lord came unto me, saying. This was a new commission to preach again to the prophet's countrymen, which he had not done since Eze 24:27." },
    ],
  ],
  // October
  [
    [
      { reference: "1 Kings 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Solomon made affinity with Pharaoh--This was a royal title, equivalent to \"sultan,\" and the personal name of this monarch is said to have been Vaphres." },
      { reference: "Ezekiel 34:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophecy of this chapter is not dated, nor any of those that follow it, till ch. xl. It is most probable that it was delivered after the completing of Jerusalem's destruction, when it would be very seasonable to enquire into the causes of it." },
    ],
    [
      { reference: "1 Kings 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Solomon upon his throne (v. 1): So king Solomon was king, that is, he was confirmed and established king over all Israel, and not, as his successors, only over two tribes." },
      { reference: "Ezekiel 35:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Mount Seir--that is, Idumea (Gen 36:9). Singled out as badly pre-eminent in its bitterness against God's people, to represent all their enemies everywhere and in all ages." },
    ],
    [
      { reference: "1 Kings 6:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And it came to pass in the four hundred and eightieth year after the children of Israel were come out of Egypt. This was not in the four hundred and ninetieth year, as Beda reckoneth, much less four hundred and ninety-second, as Josephus, or five hundred and eighty-eighth, as Sulpitius." },
      { reference: "Ezekiel 36:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet had been ordered to set his face towards the mountains of Israel and prophesy against them, ch. vi. 2. The compassionate notice God takes of the present deplorable condition of the land of Israel. It has become both a prey and a derision to the heathen that are round about, v. 4." },
    ],
    [
      { reference: "1 Kings 7:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Solomon was building his own house thirteen years--The time occupied in building his palace was nearly double that spent in the erection of the temple , because neither had there been the same previous preparations for it, nor was there the same urgency as in providing a place of worship, on which the national well-being so much depended." },
      { reference: "Ezekiel 37:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Prophecies were often received, and prayers are best made, in one and the same place." },
    ],
    [
      { reference: "1 Kings 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "\"Then,\" when he had finished all the work for the house of the Lord. Solomon decked and garnished his temple before he prayed in it: so, saith one, before thou prayest prepare thy heart, which is the true temple of him who is greater than Solomon." },
      { reference: "Ezekiel 38:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Son of man, set thy face against Gog, the land of Magog, the chief prince of Meshech and Tubal. Gog means the prince of the land of Magog. The title was probably a common one of the kings of the country, as \"Pharaoh\" in Egypt." },
    ],
    [
      { reference: "1 Kings 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And it came to pass, when Solomon had finished the building of the house of the Lord, and the king's house. The house of the Lord was finished in seven years, 1 Kings 6:38; and the king's house was his own palace, which was finished in thirteen years, 1 Kings 7:1; and so was all Solomon's desire which he was pleased to do." },
      { reference: "Ezekiel 39:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "This prophecy begins as that before (ch. xxxviii. 3, 4, I am against thee, and I will turn thee back); for there is need of line upon line, both for the conviction of Israel's enemies and the comfort of Israel's friends." },
    ],
    [
      { reference: "1 Kings 10:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here an account of the visit which the queen of Sheba made to Solomon, no doubt when he was in the height of his piety and prosperity." },
      { reference: "Ezekiel 40:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the five and twentieth year of our captivity, in the beginning of the year, in the tenth day of the month. This is reckoned from Jeconiah's captivity, from whence this prophet begins his dates: he calls it our captivity, because he himself was then carried captive; and this was twenty years after his first vision; see Ezekiel 1:1." },
    ],
    [
      { reference: "1 Kings 11:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "King Solomon's love was a lustful and not a lawful one, and of women who were not only of foreign countries, but not his lawful wives, and these many: together with the daughter of Pharaoh; besides her, or as he loved her, and perhaps more; his sin was not that he loved her who was his lawful wife, but others with her." },
      { reference: "Ezekiel 41:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We are still attending a prophet that is under the guidance of an angel, and therefore attend with reverence, though we are often at a loss to know both what this is and what it is to us." },
    ],
    [
      { reference: "1 Kings 12:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Rehoboam went to Shechem--He was the oldest, and perhaps the only son of Solomon, and had been, doubtless, designated by his father heir to the throne, as Solomon had been by David." },
      { reference: "Ezekiel 42:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After the dimensions of the gates and courts of this building had been shown, and that of itself, the holy and most holy place, with the ornaments thereof; the prophet is brought by his guide into the outward court, which encompassed the building to the north part of it; probably he came out of the north gate of the house into it." },
    ],
    [
      { reference: "1 Kings 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And, behold, there came a man of God out of Judah by the word of the Lord unto Bethel. This man of God, whom Josephus calls Jadon, is perhaps the same with Iddo, who is by the Jewish writers generally thought to be this man of God, and which may seem to be countenanced by 2 Chronicles 9:29 but cannot be, because this man was quickly slain, whereas Iddo lived after Rehoboam, and wrote his acts, first and last, nay, after Ahijah his son." },
      { reference: "Ezekiel 43:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The prophet saw not the glory of God till he had first seen the mount measured, the temple restored. Men must usually wait upon God in the use of means ere they see the King in his glory." },
    ],
    [
      { reference: "1 Kings 14:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "At that time Abijah the son of Jeroboam fell sick. The phrase At that time is used often loosely and indefinitely in sacred history. This domestic incident in the family of Jeroboam probably occurred towards the end of his reign; his son Abijah was of age and considered by the people the heir to the throne." },
      { reference: "Ezekiel 44:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The prophet is here brought to review what he had before once surveyed; for, though we have often looked into the things of God, they will yet bear to be looked over again, such a copiousness there is in them." },
    ],
    [
      { reference: "1 Kings 15:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here a short account of the short reign of Abijam the son of Rehoboam king of Judah. Jeroboam indeed survived Rehoboam, but Rehoboam's Abijah lived to succeed him and to be a terror to Jeroboam, while Jeroboam's Abijah (whom we read of ch. xiv. 1) died before him." },
      { reference: "Ezekiel 45:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Moreover, when ye shall divide by lot the land for inheritance, ye shall offer an oblation unto the Lord. The word rendered offer an oblation comes from a Hebrew root to \"heave\" or \"raise\"; when anything was offered to God, the offerer raised the hand. The special territorial division for the tribes is given in the forty-seventh and forty-eighth chapters." },
    ],
    [
      { reference: "1 Kings 16:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then the word of the Lord came to Jehu the son of Hanani against Baasha. Jehu was also a prophet, and had, by good education, fitted him for the office." },
      { reference: "Ezekiel 46:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The east gate, which was kept shut at other times, was to be opened on the sabbath days, on the moons (v. 1), and whenever the prince offered a voluntary offering, v. 12." },
    ],
    [
      { reference: "1 Kings 17:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Elijah the Tishbite--This prophet is introduced as abruptly as Melchisedek--his birth, parents, and call to the prophetic office being alike unrecorded. He is supposed to be called the Tishbite from Tisbeh, a place east of Jordan." },
      { reference: "Ezekiel 47:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The prophet seems to allude to those waters, which by conduits were conveyed to the altar to wash away the blood of the sacrifices and filth of the temple, which else would have been very offensive and noisome." },
    ],
    [
      { reference: "1 Kings 18:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "And the word of the Lord came to Elijah in the third year. In the New Testament, it is said there was no rain \"for the space of three years and six months\" ." },
      { reference: "Ezekiel 48:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Now these are the names of the tribes. The tribes are in this chapter assigned their several seats, and the land divided among them; but this division is much different from that of old, which was a plain prediction of a perfect and total abrogation of the Mosaic polity and Levitical worship, together with a new state of the Church of God after the coming of Jesus Christ." },
    ],
    [
      { reference: "1 Kings 19:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Elijah arose, and went for his life--He entered Jezreel full of hope. But a message from the incensed and hard-hearted queen, vowing speedy vengeance for her slaughtered priests, dispelled all his bright visions of the future." },
      { reference: "Daniel 1:1", author: "John Calvin", work: "Commentaries", text: "And the Lord gave Jehoiakim king of Judah into his hand, with part of the vessels of the house of God: which he carried into the land of Shinar to the house of his god; and he brought the vessels into the treasury of his god. These are not two different things, but the Prophet explains and confirms the same sentiments by a change of phrase, and says that the vessels which Nebuchadnezzar had brought into the land of Shinar were laid up in the house of the treasury." },
    ],
    [
      { reference: "1 Kings 20:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And there were thirty and two kings with him. Reguli means petty kings, such as once were the kings of Canaan, thirty-two likewise in number; such as were once the kings of this land." },
      { reference: "Daniel 2:1", author: "John Calvin", work: "Commentaries", text: "King Nebuchadnezzar dreamt in the second year of his reign. This seems contrary to the opinion expressed in the first chapter; for if Nebuchadnezzar besieged Jerusalem in the first year of his reign, how could Daniel be already reckoned among the wise men and astrologers, while he was as yet but a disciple?" },
    ],
    [
      { reference: "1 Kings 21:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After the two battles with the king of Syria, in which Ahab was victorious, and after he had let Benhadad, a blasphemer, and injurious to him, go free: that Naboth the Jezreelite had a vineyard, which was in Jezreel; of which place or \"who was in Jezreel\"." },
      { reference: "Daniel 3:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have no certainty concerning the date of this story, only that if this image, which Nebuchadnezzar dedicated, had any relation to that which he dreamed of, it is probable that it happened not long after that; some reckon it to be about the seventh year of Nebuchadnezzar, a year before Jehoiachin's captivity, in which Ezekiel was carried away." },
    ],
    [
      { reference: "1 Kings 22:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "And they continued three years without war between Syria and Israel. The disastrous defeat of Ben-hadad had so destroyed his army and exhausted the resources of his country, that, however eager, he was unable to recommence active hostilities against Israel." },
      { reference: "Daniel 4:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter was written by Nebuchadnezzar himself; and was either taken out of his archives, or given by him to Daniel, who under divine inspiration inserted it into this work of his." },
    ],
    [
      { reference: "2 Kings 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Then Moab rebelled against Israel after the death of Ahab. Moab had been in subjection to them from the times of David (2 Samuel 8:2), refusing to pay a tribute as they had done, taking advantage of Ahab's ill success with the king of Syria, and of his death, and the condition and circumstances of his successor." },
      { reference: "Daniel 5:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Belshazzar the king made a great feast. Belshazzar was son to Evilmerodach, grandson to Nebuchadnezzar, whose line failed in this king, according to Jer 27:7. Of Evilmerodach, Daniel saith nothing, because nothing remarkable happen in his time but what was before related." },
    ],
    [
      { reference: "2 Kings 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And it came to pass, when the Lord would take up Elijah into heaven by a whirlwind. This was by lifting him up from the earth; and as it was the purpose and will of God, Elijah had notice of it, as appears by his motions to different places, under a divine direction." },
      { reference: "Daniel 6:1", author: "John Calvin", work: "Commentaries", text: "The king committed the care of his affairs to three men, lest anything should be lost through passing through too many hands. For experience shews us how confusion is caused by a multitude. If there had been only there an hundred and twenty governors of provinces, many inconveniences must have happened, and much loss would have occurred; hence the king placed three prefects over these hundred and twenty." },
    ],
    [
      { reference: "2 Kings 3:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Jehoram was bad, but not so bad, so overmuch wicked, as Solomon speaks, Eccl. vii. 17. Perhaps Jehoshaphat, though by his alliance with the house of Ahab he made his own family worse, did something towards making Ahab's better." },
      { reference: "Daniel 7:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "In the first year of Belshazzar king of Babylon Daniel had a dream. Good Hebrew manuscripts have Belshazzar, meaning Bel is to be burnt with hostile fire (Jer 50:2; Jer 51:44). In the history he is called by his ordinary name; in the prophecy, which gives his true destiny, he is called a corresponding name, by the change of a letter." },
    ],
    [
      { reference: "2 Kings 4:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In this fourth chapter four signal miracles are set forth done by Elisha, worthily called Thaumaturgus, or, the wonder worker. Lord God, I thank thee for my present poverty, and now, I pray thee, take care of my poor wife and children, to whom I cannot bequeath house, lands, possessions, moneys." },
      { reference: "Daniel 8:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The date of this vision, v. 1. It was in the third year of the reign of Belshazzar, which proved to be his last year, as many reckon; so that this chapter also should be, in order of time, before the fifth." },
    ],
    [
      { reference: "2 Kings 5:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Our saviour's miracles were intended for the lost sheep of the house of Israel, yet one, like a crumb, fell from the table to a woman of Canaan; so this one miracle Elisha wrought for Naaman, a Syrian; for God does good to all, and will have all men to be saved." },
      { reference: "Daniel 9:1", author: "John Calvin", work: "Commentaries", text: "In this chapter Daniel will explain to us two things. First, how very ardently he was accustomed to pray when the time of redemption, specified by Jeremiah, drew nigh; and next, he will relate the answer he received from God to his earnest entreaties." },
    ],
    [
      { reference: "2 Kings 6:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Our college is so crowded, that unless some course be taken, some of us shall be necessitated to lie out of doors; as bees hang out of the hive’s mouth on heaps, through lack of room within." },
      { reference: "Daniel 10:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "In the third year of Cyrus king of Persia a thing was revealed unto Daniel. This was two years after Cyrus' decree for the restoration of the Jews had gone forth, in accordance with Daniel's prayer in Dan. 9:3-19." },
    ],
    [
      { reference: "2 Kings 7:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Hear ye the word of the Lord--This prediction, though uttered first to the assembled elders, was intimated to the king's messengers, who reported it to Jehoram (Kg2 7:18)." },
      { reference: "Daniel 11:1", author: "John Calvin", work: "Commentaries", text: "Interpreters explain this verse in various ways. Some think the angel fought for the Persian king, and follow up their opinion, because he did not for the first time begin now to defend that monarchy in favor of the chosen people, but had done so from the very beginning." },
    ],
    [
      { reference: "2 Kings 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "For the Lord hath called for a famine. God invited the famine—a metaphor, saith Vatablus, from such as invite others to a feast. Famines and the like public calamities are God’s guests, and come at his call." },
      { reference: "Daniel 12:1", author: "John Calvin", work: "Commentaries", text: "The angel no longer relates future occurrences specially, but proclaims God to be in general the guardian of his Church, so as to preserve it wonderfully amidst many difficulties and dreadful commotion’s, as well as in the profound darkness of disaster and death." },
    ],
    [
      { reference: "2 Kings 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Elisha the prophet called one of the children of the prophets. The Jews generally say this was Jonah the son of Amittai; and Elisha said to him, Gird up thy loins (his loose and long garments about his loins, for quicker dispatch in travelling), and take this box of oil in thine hand, for an use after directed to, and go to Ramothgilead." },
      { reference: "Hosea 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is the prophet's name and surname; which he himself, as other prophets, prefixes to his prophecy, for the satisfaction of all that he is ready to attest what he writes to be of God; he sets his hand to it, as that which he will stand by." },
    ],
    [
      { reference: "2 Kings 10:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Ahab had seventy sons in Samaria--As it appears (Kg2 10:13), that grandsons are included it is probable that this number comprehended the whole posterity of Ahab." },
      { reference: "Hosea 2:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "These words are to be considered either in connection with the latter part of the preceding chapter, and as directed to the sons of the living God, who had not been, but now were, \"Ammi\", the Lord's people; and who had not, but now have, \"Ruhamah\", obtained mercy." },
    ],
    [
      { reference: "2 Kings 12:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the seventh year of Jehu Jehoash began to reign; so that he reigned twenty one or twenty two years contemporary with Jehu's reign, for Jehu reigned twenty eight years: and forty years reigned he in Jerusalem; the same number of years David and Solomon reigned: and his mother's name was Zibiah of Beersheba; a city in the tribe of Simeon, in the extreme part of the land of Canaan southward." },
      { reference: "Hosea 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "This yet is emphatic: and it is as if he had said, Go over the same subject again in shorter discourse, and lay before them the same truths, but in more lively colours, that the obstinate may be left without excuse, and the penitent may not be left without comfort." },
    ],
    [
      { reference: "2 Kings 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the same year in which Joash was so zealous and busy in repairing the temple, 2 Kings 12:6, Jehoahaz the son of Jehu began to reign over Israel in Samaria; whereas Joash began to reign in the seventh year of Jehu, and Jehu reigned but twenty eight years, 2 Kings 10:36, and 2 Kings 12:1, this could be but the twenty first of Joash." },
      { reference: "Hosea 5:1", author: "John Calvin", work: "Commentaries", text: "The Prophet here again preaches against the whole people: but he mainly directs his discourse to the priests and the rulers; for they were the source of the prevailing evils: the priests, intent on gain, neglected the worship of God; and the chief men, as we have seen, were become in every way corrupt." },
    ],
  ],
  // November
  [
    [
      { reference: "2 Kings 14:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Amaziah, the son and successor of Joash, is the king whom here we have an account of. In the temple; and there he acted, in some measure, well, like Joash, but not like David, v. 3." },
      { reference: "Hosea 7:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Probably delivered in the interreign and civil war at Pekah's death; for Hos 7:7, \"all their kings . . . fallen,\" refers to the murder of Zechariah, Shallum, Menahem, Pekahiah, and Pekah." },
    ],
    [
      { reference: "2 Kings 15:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "That which is peculiar, v. 5 (that God smote him with a leprosy) is more largely related, with the occasion of it, 2 Chron. xxvi. 16, &c., where we have also a fuller account of the glories of the former part of his reign, as well as of the disgraces of the latter part of it." },
      { reference: "Hosea 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Thus saith the Lord, Set the trumpet to thy mouth. This is a hasty expression, an abrupt and imperfect speech, common with such as are moved with passions, of anger, grief, or fear, as Hos 5:8, \"after thee, O Benjamin.\"" },
    ],
    [
      { reference: "2 Kings 16:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "That he did not that which was right like David (v. 2), that is, he had none of that concern and affection for the instituted service and worship of God for which David was celebrated." },
      { reference: "Hosea 9:1", author: "John Calvin", work: "Commentaries", text: "It is not known at what time the Prophet delivered this discourse, but it is enough to know that it is directed against the obstinate wickedness of the people, because they could by no means be turned to repentance, though their defection was, at the same time, manifest." },
    ],
    [
      { reference: "2 Kings 17:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In the twelfth year of Ahaz king of Judah began Hoshea the son of Elah to reign in Samaria over Israel. Heb., He reigned, sc., as an absolute king, and no longer a vassal or tributary to the king of Assyria as before." },
      { reference: "Hosea 10:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Israel is an empty vine--stripped of its fruits, (Nah 2:2); compelled to pay tribute to Pul (Kg2 15:20). MAURER translates, \"A widespreading vine\"; so the Septuagint." },
    ],
    [
      { reference: "2 Kings 18:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now it came to pass in the third year of Hoshea son of Elah king of Israel, that Hezekiah the son of Ahaz king of Judah began to reign. He was twenty and five years old when he began to reign--According to this statement (compare Kg2 16:2), he must have been born when his father Ahaz was no more than eleven years old." },
      { reference: "Hosea 11:1", author: "John Calvin", work: "Commentaries", text: "God here expostulates with the people of Israel for their ingratitude. The obligation of the people was twofold; for God had embraced them from the very first beginning, and when there was no merit or worthiness in them." },
    ],
    [
      { reference: "2 Kings 19:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "It is easy for the blasphemous Assyrians to wag a wicked tongue; these dead dogs will be barking and blaspheming without measure, till God please to gag them." },
      { reference: "Hosea 12:1", author: "John Calvin", work: "Commentaries", text: "The Prophet here inveighs against the vain hopes of the people, for they were inflated with such arrogance, that they despised all instruction and all admonitions." },
    ],
    [
      { reference: "2 Kings 20:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In those days was Hezekiah sick unto death. His sickness was about the time that Sennacherib invaded Judea, threatened Jerusalem with a siege, and his army was destroyed by an angel from heaven; but, whether it was before or after the destruction of his army, interpreters are not agreed." },
      { reference: "Hosea 13:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Idolatry was the sin that did most easily beset the Jewish nation till after the captivity; the ten tribes from the first were guilty of it, but especially after the days of Ahab; and this is the sin which, in these verses, they are charged with." },
    ],
    [
      { reference: "2 Kings 21:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Manasseh was twelve years old when he began to reign--He must have been born three years after his father's recovery; and his minority, spent under the influence of guardians who were hostile to the religious principles and reforming policy of his father, may account in part for the anti-theocratic principles of his reign." },
      { reference: "Hosea 14:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "O Israel, return unto the Lord thy God. Return to him from whom they had revolted and backslidden; whose worship and service they had forsaken, and whose word and ordinances they had slighted and neglected, and had served idols, and had given into idolatry, superstition, and will worship." },
    ],
    [
      { reference: "2 Kings 22:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Josiah was eight years old when he began to reign. He must have been born when his father was but sixteen, for Amon lived but twenty four years, 2 Kings 21:19, and he reigned thirty and one years in Jerusalem; and so must die at thirty nine years of age: and his mother's name was Jedidah, the daughter of Adaiah of Boscath; a city of the tribe of Judah." },
      { reference: "Joel 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "See the note on Hos 1:1, with whom Jerome and some other interpreters make this prophet a contemporary, for the likeness of argument; and that common canon of the Jewish doctors, that the prophet who sets not down his time is to be held of the same time with him that is placed before him." },
    ],
    [
      { reference: "2 Kings 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter treats of Josiah's reading the book of the law, and of him and the people renewing the covenant with God, 2 Kings 23:1, and of his removing idols and idolatry in every shape, and witchcraft, out of the land, which he did in the sincerity of his heart, 2 Kings 23:4." },
      { reference: "Joel 2:1", author: "John Calvin", work: "Commentaries", text: "This chapter contains serious exhortations, mixed with threatening; but the Prophet threatens for the purpose of correcting the indifference of the people, whom we have seen to have been very tardy to consider God’s judgments." },
    ],
    [
      { reference: "2 Kings 24:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "We have here the first mention of a name which makes a great figure both in the histories and in the prophecies of the Old Testament; it is that of Nebuchadnezzar, king of Babylon (v. 1), that head of gold." },
      { reference: "Joel 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "For, behold, in those days, and in that time, when I shall bring again the captivity of Judah and Jerusalem. To bring again the captivity means to reverse it. The Jews restrict this to the return from Babylon. Christians refer it to the coming of Christ." },
    ],
    [
      { reference: "2 Kings 25:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In the tenth month, in the tenth day of the month. This was revealed to Ezekiel in Babylon. And although this day of the tenth month was by the law appointed for a day of expiation or atonement, yet now \"an end was come, the end was come, it watched against them, behold, it was come, an evil, an only evil was come, was come,\" as Ezekiel hath it." },
      { reference: "Amos 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The general character of this prophecy. It consists of the words which the prophet saw. The person by whom this prophecy was sent—Amos, who was among the herdmen of Tekoa, and was one of them." },
    ],
    [
      { reference: "1 Chronicles 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "This paragraph has Adam for its first word and Abraham for its last. Between the creation of the former and the birth of the latter were 2000 years, almost the one-half of which time Adam himself lived." },
      { reference: "Amos 2:1", author: "John Calvin", work: "Commentaries", text: "Now Amos prophesies here against the Moabites, and proclaims respecting them what we have noticed respecting the other nations, — that the Moabites were wholly perverse, that no repentance would be hoped for, as they had added crimes to crimes, and reached the highest pitch of wickedness; for, as we have said, the number, seven, imports this." },
    ],
    [
      { reference: "1 Chronicles 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "During the time of David's exile, we read not of any child he had: and so he had the less to care for." },
      { reference: "Amos 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Children of Israel--not merely the ten tribes, but \"the whole family brought up from Egypt\"; all the descendants of Jacob, including Judah and Benjamin." },
    ],
    [
      { reference: "1 Chronicles 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now the sons of Reuben--In proceeding to give this genealogy, the sacred historian states, in a parenthesis (Ch1 5:1-2), the reason why it was not placed first, as Reuben was the oldest son of Jacob." },
      { reference: "Amos 4:1", author: "John Calvin", work: "Commentaries", text: "He who divided the chapters seems not to have well considered the Prophet’s argument: for he pursues here his reproof of the rich, and he had been prophesying against the chief men in the kingdom of Israel." },
    ],
    [
      { reference: "1 Chronicles 7:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Let no people complain of their numbers, provided they suffer none to be idle. That they were a valiant tribe, men of might (v. 2, 5), chief men, v. 3." },
      { reference: "Amos 5:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Hear ye this word which I take up against you, even a lamentation, O house of Israel. This word was not Amos's own word, but the word of the Lord; and he took it up, by his direction, as a heavy burden as some prophecies are called, and this was; and which, though against them, a reproof for their sins, and denunciation of punishment for them, yet was to be heard." },
    ],
    [
      { reference: "1 Chronicles 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "So all Israel were reckoned by genealogies. This was not now by the writer of this book in the preceding chapters; for two of the tribes are not reckoned at all, and the rest but in part; but there had been kept an exact account of them: and, behold, they were written in the book of the kings of Israel." },
      { reference: "Amos 6:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The first words of the chapter are the contents of these verses; but they sound very strangely, and contrary to the sentiments of a vain world: Woe to those that are at ease!" },
    ],
    [
      { reference: "1 Chronicles 11:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Then all Israel gathered themselves to David unto Hebron--This event happened on the death of Ish-bosheth (see on Sa2 5:1)." },
      { reference: "Amos 7:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Thus hath the Lord God showed unto me. In what follows in this and the two chapters, the prophet first delivered what he heard from the Lord; now what he saw—the same thing, the ruin of the ten tribes—is here expressed as before, but in a different form: before in prophecy, here in vision, the more to affect and work upon the hearts of the people." },
    ],
    [
      { reference: "1 Chronicles 13:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And David consulted with the captains of thousands and hundreds, and with every leader. He consulted with the chiliarchs and centurions, and every officer in that large body of armed men in every tribe, who met to make and crown him king: for at that time was this consultation had, and therefore is connected with it; though the affair advised about was not yet done, as Dr. Lightfoot observes, and was not done until some considerable time afterwards." },
      { reference: "Amos 8:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And behold a basket of summer fruit. The basket was made up haply in the form of a dog, as the word Calub seemeth to import. Heb. of summer; that is, of that which the summer affordeth; toward the end of it especially, when fruits ripen, and even fall into the hand of the gatherer." },
    ],
    [
      { reference: "1 Chronicles 15:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And David made him houses in the city of David. With the help of the masons and carpenters Hiram sent him (1 Chronicles 14:1), the royal palace is meant, with all the apartments in it, which were many and large, as so great a family he had required, and with all the out houses to it necessary for his servants, and their offices." },
      { reference: "Amos 9:1", author: "John Calvin", work: "Commentaries", text: "The Prophet confirms the threatening which we have already explained; for he says that the people would be soon removed, as there was now no hope of repentance." },
    ],
    [
      { reference: "1 Chronicles 16:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "It was a glorious day when the ark of God was safely lodged in the tent David had pitched for it. Note, Though God's word and ordinances may be clouded and eclipsed for a time, they shall at length shine out of obscurity." },
      { reference: "Obadiah 1:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "The result of the ambassador's message on the heathen is, they simultaneously exclaim, \"Arise ye, and let us (with united strength) rise,\" &c. quotes this." },
    ],
    [
      { reference: "1 Chronicles 17:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "David could not be easy in a house of cedar while the ark was lodged within curtains, v. 1. The concerns of the public should always be near our hearts." },
      { reference: "Jonah 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Now the word of the Lord came unto Jonah the son of Amittai. Heb., And the word; for with that particle And the Hebrews sometimes begin a discourse, as Eze 1:1 Lev 1:1, an elegance proper to that tongue." },
    ],
    [
      { reference: "1 Chronicles 18:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "After this, it is said (v. 1), David did those great exploits. After the sweet communion he had had with God by the word and prayer, as mentioned in the foregoing chapter, he went on his work with extraordinary vigour and courage, conquering and to conquer." },
      { reference: "Jonah 2:1", author: "John Calvin", work: "Commentaries", text: "When Jonah says that he prayed from the bowels of the fish, he shows first with what courage of mind he was endued." },
    ],
    [
      { reference: "1 Chronicles 19:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "After this. This phrase seems to indicate that the incident now to be related took place immediately, or soon after the wars described in the preceding chapter. But the chronological order is loosely observed, and the only just inference that can be drawn from the use of this phrase is, that some farther account is to be given of the wars against the Syrians." },
      { reference: "Jonah 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "\"Return, ye backsliding children\" (saith the Father of mercies), \"and I will heal your backslidings,\" Jer 3:22." },
    ],
    [
      { reference: "1 Chronicles 21:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Satan stood up against Israel--God, by withdrawing His grace at this time from David (see on Sa2 24:1), permitted the tempter to prevail over him." },
      { reference: "Jonah 4:1", author: "John Calvin", work: "Commentaries", text: "Jonah, according to Jerome, grieved because he perceived as in a mirror the near ruin of Israel: but this notion is extremely frivolous; for, immediately after, God reproved Jonah. What then will the foolish and puerile apology of Jerome avail the Prophet, since God has declared that he acted perversely in grieving?" },
    ],
    [
      { reference: "1 Chronicles 22:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The place fixed for the building of the temple (v. 1): Then David said, by inspiration of God, and as a declaration of his mind, This is the house of the Lord God." },
      { reference: "Micah 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The word of the Lord that came to Micah the Morasthite. Micah is so called, either from Mareshah, mentioned Micah 1:15; and was a city in the tribe of Judah, Joshua 15:44; as the Targum, Jarchi, Kimchi, and Zacutus; or rather from Moresheth, from which Moreshethgath, Micah 1:14; is distinguished; which Jerom says was in his time a small village in the land of Palestine, near Eleutheropolis." },
    ],
    [
      { reference: "1 Chronicles 23:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "David was perhaps now in the last year of his age, about seventy years old, though before he was bedridden; see 1 Chronicles 28:2, he made Solomon his son king over Israel; declared him to be his successor; this was before the affair of Adonijah, for then he ordered him to be anointed king, and placed on the throne." },
      { reference: "Micah 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "God was coming forth against this people to destroy them, and here he shows what was the ground of his controversy with them; it is that which is often mentioned as a sin that hastens the ruin of nations and families as much as any, the sin of oppression." },
    ],
    [
      { reference: "1 Chronicles 24:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Now these are the divisions of the sons of Aaron--(See on Ch1 23:6)." },
      { reference: "Micah 3:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This seems to be a new sermon or discourse, delivered at another time and to another people than the preceding for, as that chiefly concerns the ten tribes, this the two tribes of Judah and Benjamin, and was spoken to them in the times of Hezekiah, as appears from Jeremiah 26:18." },
    ],
    [
      { reference: "1 Chronicles 26:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Concerning the divisions of the porters. The porters, or doorkeepers, had it for their business to open and shut the doors of the temple, to keep all impure and improper persons from entering into it, or any of the vessels being carried out of it, and to prevent tumults and riots about it." },
      { reference: "Micah 4:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "God reserveth his best comforts till the last, as that ruler of the feast did his best wine, Joh 2:10, and as the sweetest of the honey lieth at the bottom." },
    ],
    [
      { reference: "1 Chronicles 28:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And David assembled all the princes of Israel. These were the princes of the tribes, whose names are given in 1 Chronicles 27:16, and the captains of the companies that ministered to the king by course; monthly, each having 24,000 men under him, whose names are expressed, 1 Chronicles 27:2 and the captains over the thousands; of which there were twenty four in a course, at the head of each 1000, under the chief captain." },
      { reference: "Micah 5:1", author: "John Calvin", work: "Commentaries", text: "To encourage the faithful to patience, the Prophet again reminds them that hard and severe time was nigh; for it was needful to put them in mind often of the approaching calamity, lest terror should wholly discourage them." },
    ],
  ],
  // December
  [
    [
      { reference: "1 Chronicles 29:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The palace to be built was not for man, but for the Lord God; and the more was contributed towards the building the more magnificent it would be, and therefore the better would it answer the intention." },
      { reference: "Micah 6:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Arise, contend thou before the mountains, and let the hills hear thy voice. Israel is called by Jehovah to plead with Him in controversy. Mic 5:11-13 suggested the transition from those happy times described in the fourth and fifth chapters, to the prophet's own degenerate times and people." },
    ],
    [
      { reference: "2 Chronicles 1:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. Solomon's great prosperity, v. 1. Though he had a contested title, yet, God being with him, he was strengthened in his kingdom; his heart and hands were strengthened, and his interest in the people." },
      { reference: "Micah 7:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "This last sermon of his the prophet begins with a pathetic queritation, bewailing his own unhappiness in the little good success of his ministry." },
    ],
    [
      { reference: "2 Chronicles 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Solomon's wisdom was given him, not merely for speculation, to entertain himself (though it is indeed a princely entertainment), nor merely for conversation, to entertain his friends, but for action; and therefore to action he immediately applies himself." },
      { reference: "Nahum 1:1", author: "John Calvin", work: "Commentaries", text: "The import of the word burden is suitable here. It is the same thing as though Nahum had said that he was sent by God as a herald, to proclaim war on the Ninevites for the sake of the chosen people." },
    ],
    [
      { reference: "2 Chronicles 3:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Then Solomon began to build the house of the Lord at Jerusalem in mount Moriah. This was where Isaac, as a type of Christ, bore the wood, obeyed his father, and should have been sacrificed. Calvary, where our Saviour suffered, was either a part of this mount, or very near unto it." },
      { reference: "Nahum 2:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "He that dasheth in pieces--God's \"battle axe,\" wherewith He \"breaks in pieces\" His enemies. Watch the way--by which the foe will attack, so as to be ready to meet him." },
    ],
    [
      { reference: "2 Chronicles 5:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Solomon brought in all the things that David his father had dedicated--the immense sums and the store of valuable articles which his father and other generals had reserved and appropriated for the temple (Ch1 22:14; Ch1 26:26)." },
      { reference: "Nahum 3:1", author: "John Calvin", work: "Commentaries", text: "The Prophet, as I have said, more clearly expresses here the reason why the vengeance of God would be so severe on the Ninevites, — because they had wholly given themselves up to barbarous cruelty; and hence he calls it the bloody city." },
    ],
    [
      { reference: "2 Chronicles 6:12", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Solomon had, in the foregoing verses, signed and sealed, as it were, the deed of dedication, by which the temple was appropriated to the honour and service of God." },
      { reference: "Habakkuk 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This prophecy is called a \"burden\", or something took up and carried, being what the prophet received from the Lord, and went with to the people of the Jews, and was a heavy burdensome prophecy to them; declaring the calamities that should come upon them by the Chaldeans, who would invade their land, and carry them captive." },
    ],
    [
      { reference: "2 Chronicles 7:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Now when Solomon had made an end of praying. This was the prayer recorded in the preceding chapter: the fire came down from heaven and consumed the burnt offering and the sacrifices; which was the token God gave of his acceptance of them, of which there had been several instances before, Leviticus 9:24, 1 Kings 18:38, and the glory of the Lord filled the house." },
      { reference: "Habakkuk 2:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "I will look up, will look round, will look within, and watch to see what he will say unto me, will listen attentively to the words of his mouth and carefully observe the steps of his providence, that I may not lose the least hint of instruction or direction." },
    ],
    [
      { reference: "2 Chronicles 8:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Solomon built them, &c.--These cities lay in the northwest of Galilee. Though included within the limits of the promised land, they had never been conquered." },
      { reference: "Habakkuk 3:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "As to the name, character, and office of the prophet, see Gill on Habakkuk 1:1. This chapter is entitled a \"prayer\" of his, a supplicatory one, put up in an humble and earnest manner, and in the exercise of faith, and under the influence of a spirit of prophecy." },
    ],
    [
      { reference: "2 Chronicles 9:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The ninth chapter is the same with 1 Kings 10:1 excepting 2 Chronicles 9:26, which agrees with 1 Kings 4:21, the same with 1 Kings 11:41, only in 2 Chronicles 9:29 it is more largely expressed that the acts of Solomon's reign were written in the book of Nathan the prophet, and in the prophecy of Ahijah the Shilonite." },
      { reference: "Zephaniah 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "The word of the Lord which came unto Zephaniah. Zephaniah is, by interpretation, God’s secretary, or hidden one (Psa 27:5; Psa 83:3). Zephaniah and Jeremiah were singular helps, no doubt, to that peerless king in his zealous undertakings for God." },
    ],
    [
      { reference: "2 Chronicles 10:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Rehoboam went to Shechem, after the death and internment of his father: for all Israel were come to Shechem to make him king; as was pretended, though in reality it was to seek occasion against him, and make Jeroboam king." },
      { reference: "Zephaniah 2:1", author: "John Calvin", work: "Commentaries", text: "The Prophet, after having spoken of God’s wrath, and shown how terrible it would be, and also how near, now exhorts the Jews to repentance, and thus mitigates the severity of his former doctrine, provided their minds were teachable." },
    ],
    [
      { reference: "2 Chronicles 11:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "How the ten tribes deserted the house of David we read in the foregoing chapter. They had formerly sat loose to that family (2 Sam. xx. 1, 2), and now they quite threw it off, not considering how much it would weaken the common interest and take Israel down from that pitch of glory at which it had arrived in the last reign." },
      { reference: "Zephaniah 3:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Woe to her that is filthy and polluted, to the oppressing city. The following term, \"polluted,\" refers rather to her inward moral filth, in spite of her outward ceremonial purity. Grotius says, the Hebrew is used of women who have prostituted their virtue." },
    ],
    [
      { reference: "2 Chronicles 13:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Abijah's mother was called Maachah, the daughter of Absalom, ch. xi. 20; here she is called Michaiah, the daughter of Uriel. It is most probable that she was a grand-daughter of Absalom, by his daughter Tamar (2 Sam. xiv. 27), and that her immediate father was this Uriel." },
      { reference: "Haggai 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In the second year of Darius the king. Not of Darius the Mede, as Genebrard noteth, for he was predecessor to Cyrus (Dan. 5:31), and Haggai prophesied after Cyrus and Cambyses (Ezra 4:5; 5:1); neither of Darius Nothus, as Scaliger in his book De Emend. Temporum would have it (the doctrine whereof is almost wholly fictitious, saith one, and founded upon the confines of nothing); but of Darius son of Hystaspes, who succeeded Cambyses in the kingdom of Persia, being chosen king by the peers upon the neighing of his horse first, as Herodotus testifieth." },
    ],
    [
      { reference: "2 Chronicles 14:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. Asa's general character (v. 2): He did that which was good and right in the eyes of the Lord his God." },
      { reference: "Haggai 2:1", author: "John Calvin", work: "Commentaries", text: "The Prophet now states another reason why he had been sent by God, in order that he might obviate a temptation which might have hindered the work that was begun." },
    ],
    [
      { reference: "2 Chronicles 16:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "In the six and thirtieth year of the reign of Asa, Baasha . . . came up against Judah--Baasha had died several years before this date (Kg1 15:33), and the best biblical critics are agreed in considering this date to be calculated from the separation of the kingdoms, and coincident with the sixteenth year of Asa's reign." },
      { reference: "Zechariah 1:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In the eight month, in the second year of Darius, came the word of the Lord unto Zechariah. This was two months after Haggai began to prophesy. These two prophets did jointly together reprove the Jews for their sloth in rebuilding the temple, and incite them to set forward the work, Ezr 5:1, contributing their utmost help thereunto, Zec 1:2." },
    ],
    [
      { reference: "2 Chronicles 17:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Jehoshaphat . . . strengthened himself against Israel--The temper and proceedings of the kings of Israel rendered it necessary for him to prepare vigorous measures of defense on the northern frontier of his kingdom." },
      { reference: "Zechariah 2:1", author: "John Calvin", work: "Commentaries", text: "This is the reason why God confirms by many proofs the same thing; for we know how difficult the contest is, owing to the infirmity of the flesh, when grievous and sharp trials assail us." },
    ],
    [
      { reference: "2 Chronicles 18:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Now Jehoshaphat had riches and honour in abundance, and joined affinity with Ahab. He was the worse for his wealth - as most men also are, - else he had not been so fond of this new affinity with Ahab." },
      { reference: "Zechariah 3:1", author: "John Calvin", work: "Commentaries", text: "We have said at the beginning that Zechariah was sent for this end — to encourage weak minds: for it was difficult to entertain hope in the midst of so much confusion." },
    ],
    [
      { reference: "2 Chronicles 19:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And Jehoshaphat the king of Judah returned to his house in peace to Jerusalem. He returned from Ramothgilead, after Ahab was slain, to his house in peace in Jerusalem; to his palace there in safety, having narrowly escaped losing his life in the battle." },
      { reference: "Zechariah 4:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Here is, I. The prophet prepared to receive the discovery that was to be made to him: The angel that talked with him came and waked him, v. 1." },
    ],
    [
      { reference: "2 Chronicles 21:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Jehoram . . . reigned--The late king left seven sons; two of them are in our version named Azariah; but in the Hebrew they appear considerably different, the one being spelt \"Azariah,\" and the other \"Azariahu.\"" },
      { reference: "Zechariah 5:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The prophet turned himself from looking upon the candlestick and olive branches, having had a full and clear understanding of them, and looked another way, and saw another vision: and behold a flying roll, a volume or book flying in the air; it being usual for books, which were written on parchment, to be rolled up in the form of a cylinder." },
    ],
    [
      { reference: "2 Chronicles 22:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "And the inhabitants of Jerusalem made Ahaziah his youngest son king in his stead. Ahaziah was the only surviving one of the sons of Jehoram, the same with Jehoahaz, 2 Chronicles 21:17, who was saved when the rest were taken captive and slain, by his mother Athaliah, and he made his escape, and that she also escaped is clear from 2 Chronicles 22:10 for the band of men that came with the Arabians to the camp." },
      { reference: "Zechariah 6:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And whereas he saith, I turned, he declareth, that God from on every side giveth his Church clear testimonies of his care of her so that she will give heed unto them, and lift up her eyes." },
    ],
    [
      { reference: "2 Chronicles 24:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "In the seventh year of Jehu Jehoash began to reign; so that he reigned twenty one or twenty two years contemporary with Jehu's reign, for Jehu reigned twenty eight years: and forty years reigned he in Jerusalem; the same number of years David and Solomon reigned: and his mother's name was Zibiah of Beersheba; a city in the tribe of Simeon, in the extreme part of the land of Canaan southward." },
      { reference: "Zechariah 7:1", author: "John Calvin", work: "Commentaries", text: "There is no vision here, but the answer which Zechariah was commanded to give to the messengers of the captives: for he says that some had been sent from Chaldea to offer sacrifices to God, and at the same time to inquire whether the fast, which they had appointed when the city was taken and destroyed, was to be observed." },
    ],
    [
      { reference: "2 Chronicles 25:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "Amaziah was no enemy to religion, but a cool and indifferent friend. Such is the character of too many in this Laodicean age: they do that which is good, but not with the heart, not with a perfect heart." },
      { reference: "Zechariah 8:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "After urging them to obedience by the fate of their fathers, he urges them to it by promises of coming prosperity." },
    ],
    [
      { reference: "2 Chronicles 26:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "In this and the next ten chapters we have the histories of Uzziah and ten more kings of Judah, in whose days prophesied the most of the prophets, both major and minor: to whose writings these eleven chapters lend not a little light, and are therefore diligently to be read and heeded." },
      { reference: "Zechariah 9:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "After the precious promises we had in the foregoing chapter of favour to God's people, their persecutors, who hated them, come to be reckoned with, those particularly that bordered close upon them." },
    ],
    [
      { reference: "2 Chronicles 27:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "There is not much more related here concerning Jotham than we had before, 2 Kings xv. 32, &c." },
      { reference: "Zechariah 10:1", author: "John Calvin", work: "Commentaries", text: "Zechariah, after having shown that God would be bountiful towards the Jews, so that nothing necessary to render life happy and blessed should be wanting, now reproves them for their unbelief, because they did not expect from the Lord what he was ready fully to bestow on them." },
    ],
    [
      { reference: "2 Chronicles 29:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Hezekiah began to reign, &c.--(see on Kg2 18:1). His mother's name, which, in Kg2 18:2, appears in an abridged form, is here given in full." },
      { reference: "Zechariah 11:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "This chapter is no less comminatory than the two former had been consolatory. The tartness of the threatening maketh men best taste the sweetness of the promise." },
    ],
    [
      { reference: "2 Chronicles 30:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Jerusalem, to keep the passover--This great religious festival had not been regularly observed by the Hebrews in their national capacity for a long time because of the division of the kingdom and the many disorders that had followed that unhappy event." },
      { reference: "Zechariah 12:1", author: "John Calvin", work: "Commentaries", text: "The inscription seems not to agree with what follows, for he does not denounce any evil on the chosen people in this chapter, but, on the contrary, comforts the miserable, and promises that God would provide for the safety of his Church." },
    ],
    [
      { reference: "2 Chronicles 31:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "Now that they had heard the law, received the sacrament, and had their hearts filled with the joy of the Lord, which was their strength, and graciously lifted up in the Lord’s ways, as 2Ch 17:6, they returned not home, till they had first done these zealous acts." },
      { reference: "Zechariah 13:2", author: "John Calvin", work: "Commentaries", text: "Here the Prophet mentions another effect, which would follow the repentance of the people, and which the Lord also would thereby produce." },
    ],
    [
      { reference: "2 Chronicles 32:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "After these things, and the establishment thereof. What is recorded in the preceding chapters, when matters were well settled, especially with respect to religion and temple service, and when Hezekiah was well established in the throne of his kingdom, had fought with and defeated the Philistines, and cast off the Assyrian yoke, and was in very prosperous circumstances." },
      { reference: "Zechariah 14:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "God's providences concerning his church are here represented as strangely changing and strangely mixed. Sometimes the tide runs high and strong against them, but presently it turns, and comes to be in favour of them; and God has, for wise and holy ends, set the one over against the other." },
    ],
    [
      { reference: "2 Chronicles 33:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "Manasseh . . . did that which was evil in the sight of the Lord--(See on 2Ki. 21:1-16)." },
      { reference: "Malachi 1:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "The burden of the word of the Lord to Israel by Malachi. By the burden is meant the prophecy of this book, so called, not because heavy, burdensome, and distressing, either for the prophet to carry, or the people to bear; for some part of it, which respects Christ, and his forerunner, was matter of joy to the people of God." },
    ],
    [
      { reference: "2 Chronicles 34:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "This chapter begins with the good reign of Josiah, the reformation he made in the land, purging it from idolatry, 2 Chronicles 34:1, relates the orders he gave to repair the house of the Lord, which was accordingly done, 2 Chronicles 34:8, when the book of the law was found and brought to him, which greatly affected him, 2 Chronicles 34:12, and the chapter is concluded with an account of reading the book in the ears of all the people, and of the king, and then making a covenant with the Lord to serve him, 2 Chronicles 34:27." },
      { reference: "Malachi 2:1", author: "John Trapp", work: "A Commentary or Exposition upon All the Books of the Old and New Testament", text: "And now, O ye priests, this commandment is for you. Now again, I must have the other bout with you, besides what I had, Mal 1:6-11, for as once from the prophets, so now from the priests, in Jerusalem profaneness is gone forth into all the land, Jer 23:15." },
    ],
    [
      { reference: "2 Chronicles 35:1", author: "John Gill", work: "An Exposition of the Old and New Testaments", text: "Moreover, Josiah kept a passover unto the Lord in Jerusalem. In Jerusalem only it was to be kept: and they killed the passover on the fourteenth day of the first month; the month Nisan, as the Targum, which was the exact time of killing the passover lamb, according to the law of Moses, Exodus 12:6, in the Vulgate Latin version of the Apocrypha in." },
      { reference: "Malachi 3:1", author: "John Calvin", work: "Commentaries", text: "Here the Prophet does not bring comfort to the wicked slanderers previously mentioned, but asserts the constancy of his faith in opposition to their blasphemous words; as though he had said, “Though they impiously declare that they have been either deceived or forsaken by the God in whom they had hoped, yet his covenant shall not be in vain.”" },
    ],
    [
      { reference: "2 Chronicles 36:1", author: "Matthew Henry", work: "An Exposition of the Old and New Testament", text: "The destruction of Judah and Jerusalem is here coming on by degrees. God so ordered it to show that he has no pleasure in the ruin of sinners, but had rather they would turn and live, and therefore gives them both time and inducement to repent and waits to be gracious." },
      { reference: "Malachi 4:1", author: "Jamieson, Fausset, and Brown", work: "A Commentary, Critical, Experimental, and Practical on the Old and New Testaments", text: "For, behold, the day cometh, that shall burn as an oven (Mal 3:2; 2Pe 3:7). Primarily is meant the judgment coming on Jerusalem; but as this will not exhaust the meaning, without supposing what is inadmissible in Scripture--exaggeration--the final and full accomplishment, of which the former was the earnest, is the day of general judgment." },
    ],
  ],
];

export default mcheyneCommentary;
