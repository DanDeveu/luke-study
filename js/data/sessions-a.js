/*
 * The Luke Study — sessions 1–11 (Luke 1:1 – 12:12).
 * Study text only. No Bible text is reproduced here; passages are summarized and referenced.
 * Markup: [[10:25-37]] = reference link, *text* = emphasis, blank line = new paragraph.
 */
(function (root) {
  var list = [
  {
    n: 1, date: "2026-12-04", title: "Two Announcements", start: [1, 1], end: [1, 80],
    intro: "Luke explains why he is writing, then tells of two unlikely pregnancies: an old priest's wife in Judea and a young woman in Nazareth.",
    orientation: "Luke opens like a careful historian, with a formal preface addressed to a man named Theophilus. He promises an orderly account, checked against what eyewitnesses handed down ([[1:1-4]]). Then the tone shifts to something closer to the old stories of Israel. A childless elderly couple, an angel in the Temple, the promise of a son: readers who knew the stories of Sarah and Hannah would hear the echoes.\n\nThe chapter is built in pairs. Gabriel announces John's birth to Zechariah, then Jesus' birth to Mary. The two mothers meet, and each birth gets a song. As you read, watch how the two stories mirror each other, and where they don't.",
    scenes: [
      { ref: "1:1-4", title: "Luke's preface", text: "Luke says others have already written accounts. He has investigated everything carefully so that Theophilus can be sure of what he has been taught." },
      { ref: "1:5-25", title: "Gabriel and Zechariah", text: "Zechariah, an elderly priest, is chosen by lot to burn incense in the sanctuary. Gabriel tells him that his wife Elizabeth, who could not have children, will bear a son named John, who will prepare the people for the Lord. Zechariah asks how he can be sure of this, and he leaves the Temple unable to speak." },
      { ref: "1:26-38", title: "Gabriel and Mary", text: "Six months later Gabriel visits Mary, a young woman in Nazareth engaged to Joseph. He announces that she will conceive a son who will be given David's throne. She asks how this can happen, hears the answer, and consents." },
      { ref: "1:39-45", title: "Mary visits Elizabeth", text: "Mary hurries to the hill country of Judea. The unborn John leaps when she arrives, and Elizabeth, filled with the Holy Spirit, calls Mary blessed for believing." },
      { ref: "1:46-56", title: "Mary's song", text: "Mary praises God in a song that turns the social order upside down. The powerful are brought down and the lowly lifted up; the hungry are fed and the rich sent away empty. She stays with Elizabeth about three months." },
      { ref: "1:57-66", title: "John is born and named", text: "The neighbours expect the boy to be named after his father. Elizabeth says his name is John, and Zechariah writes the same name on a tablet. At that moment his speech returns." },
      { ref: "1:67-80", title: "Zechariah's song", text: "Filled with the Spirit, Zechariah blesses God for keeping his promises to Israel and tells his infant son what his life's work will be. The child grows up in the wilderness." }
    ],
    question: "Zechariah ([[1:18]]) and Mary ([[1:34]]) both answer Gabriel with a question. Zechariah is struck silent, but Mary isn't, and Elizabeth later calls her blessed because she believed ([[1:45]]). Their questions look similar. What difference do you see between them? Or do you think Luke treats Zechariah unfairly?",
    deeper: {
      questions: [
        "Mary's song ([[1:46-55]]) describes God pulling rulers from their thrones and sending the rich away empty. The verbs are in the past tense, as if it has already happened. Who would hear this song as good news, and who might hear it as a threat? Is it a religious song, a political one, or both?",
        "Zechariah spends roughly nine months unable to speak ([[1:20]], [[1:64]]). The first thing he does when his voice returns is praise God. What might that silence have done to him? Have you ever been through something that changed what you said afterward?"
      ],
      note: {
        title: "Luke's preface and the Temple setting",
        parts: [
          { kind: "history", text: "Luke's opening sentence ([[1:1-4]]) follows the conventions of Greek prefaces used in historical, medical, and technical writing of the period. It is one long, polished sentence naming the person it is dedicated to. Nothing else is known for certain about Theophilus. The name means “friend of God” or “loved by God,” and some readers take it as symbolic. Others note that Luke addresses him with a formal title of respect, which suggests a real person of some standing.", sources: ["Loveday Alexander, *The Preface to Luke's Gospel* (Cambridge University Press, 1993).", "Joseph A. Fitzmyer, *The Gospel According to Luke I–IX*, Anchor Bible 28 (Doubleday, 1981)."] },
          { kind: "history", text: "Priests served at the Jerusalem Temple in rotating divisions, and the division of Abijah appears in a list in 1 Chronicles 24. Later Jewish tradition, written down in the Mishnah around 200 CE, describes lots being cast to choose who would offer the incense. It says the duty went to priests who had never offered it before. If that practice already held in Zechariah's day, this may have been the only time in his life he did it.", sources: ["1 Chronicles 24:7–19.", "Mishnah, *Tamid* 5:2."] },
          { kind: "interp", text: "Zechariah comes out to the waiting people and can't speak to them ([[1:21-22]]). Many commentators think the crowd was waiting for a priestly blessing. At the very end of the Gospel, Jesus raises his hands and blesses his followers, who then return to the Temple ([[24:50-53]]). Some read this as a deliberate frame around the whole book. Others think it is just an interesting coincidence.", sources: ["Joel B. Green, *The Gospel of Luke*, New International Commentary on the New Testament (Eerdmans, 1997)."] }
        ]
      }
    },
    connections: [
      { ref: "2:19", text: "Mary's habit of quietly pondering begins here ([[1:29]]) and returns twice in the next chapter (see also [[2:51]])." },
      { ref: "6:20-26", text: "The reversal in Mary's song, with the poor raised and the rich emptied, becomes Jesus' blessings and woes." },
      { ref: "18:27", text: "Gabriel tells Mary nothing is impossible with God ([[1:37]]). Jesus says nearly the same thing about rich people being saved." },
      { ref: "24:50-53", text: "The Gospel ends where it began, in the Temple, with blessing and praise." }
    ]
  },
  {
    n: 2, date: "2026-12-05", title: "Born Under Caesar", start: [2, 1], end: [2, 52],
    intro: "Jesus is born in Bethlehem during an imperial census, is announced to shepherds and recognized by two elderly prophets in the Temple, and at twelve is found among the teachers.",
    orientation: "Chapter 1 ended with John growing up in the wilderness. Chapter 2 widens the frame. Luke places Jesus' birth on the map of the Roman Empire, during the reign of Augustus. The emperor's decree moves a carpenter's family across the country, while heaven's announcement goes to shepherds.\n\nThe chapter has three main settings: Bethlehem, the Temple when Jesus is forty days old, and the Temple again when he is twelve. Each ends with someone amazed or pondering what it means. The last scene is the only story in any of the four Gospels about Jesus between infancy and adulthood.",
    scenes: [
      { ref: "2:1-7", title: "The census and the birth", text: "An imperial registration sends Joseph and the pregnant Mary from Nazareth to Bethlehem, David's town. She gives birth and lays the baby in a manger, because there is no place for them in the lodging." },
      { ref: "2:8-20", title: "Shepherds", text: "An angel announces the birth to shepherds working through the night, and a multitude of angels praises God. The shepherds go, find the child just as they were told, and spread the news. Mary treasures all of it, and the shepherds return praising God." },
      { ref: "2:21-24", title: "Named and presented", text: "On the eighth day the baby is circumcised and named Jesus. When the time for purification comes, the family brings him to the Temple and offers a pair of birds." },
      { ref: "2:25-35", title: "Simeon", text: "Simeon, an old man waiting for the consolation of Israel, takes the child in his arms. He says he can now die in peace and calls the child a light for the nations. Then he warns Mary that the child will cause many to fall and rise, and that a sword will pierce her own soul." },
      { ref: "2:36-40", title: "Anna, and home to Nazareth", text: "Anna, an elderly widow and prophet who never leaves the Temple, thanks God. She speaks about the child to everyone waiting for Jerusalem's redemption. The family returns to Nazareth, and the child grows in wisdom." },
      { ref: "2:41-52", title: "The boy in the Temple", text: "At twelve, after a Passover visit, Jesus stays behind in Jerusalem. His parents search for three days and find him among the teachers. His mother rebukes him, and he answers with a question about his Father's house. They don't understand. He goes home with them and is obedient." }
    ],
    question: "When his parents finally find him, Mary tells Jesus that his father and she have been searching for him in great anxiety ([[2:48]]). Jesus' first recorded words in Luke answer with a reference to a different Father ([[2:49]]). Then Luke says plainly that his parents didn't understand ([[2:50]]). Why might Luke include a story in which Jesus' own family is confused by him? What does that do for you as a reader?",
    deeper: {
      questions: [
        "The angel's message to the shepherds uses the titles Saviour, Messiah, and Lord ([[2:11]]). Luke has just named the emperor Augustus ([[2:1]]), who was also hailed as a saviour (see the note). Is Luke setting up a contrast between the two, or is that reading too much into it?",
        "Simeon's words to Mary ([[2:34-35]]) are the first dark note in Luke's story. Why might Luke place a warning about opposition and grief in the middle of the celebration?"
      ],
      note: {
        title: "When was the census?",
        parts: [
          { kind: "history", text: "Luke dates the birth to a registration held while Quirinius was governor of Syria ([[2:1-2]]), and earlier places the announcements in the days of King Herod ([[1:5]]). The Jewish historian Josephus describes a census of Judea under Quirinius in 6 CE, after Herod's son Archelaus was removed. Josephus also dates Herod's death to what most historians calculate as 4 BCE. No ancient source outside Luke mentions an empire-wide registration ordered by Augustus at the earlier date, though Augustus does list three censuses of *Roman citizens* in his own record of his achievements.", sources: ["Josephus, *Jewish Antiquities* 17.8.1 (Herod's death); 17.13.5 and 18.1.1 (Quirinius's census).", "Augustus, *Res Gestae Divi Augusti* 8.", "Raymond E. Brown, *The Birth of the Messiah*, updated ed. (Doubleday, 1993), Appendix VII."] },
          { kind: "interp", text: "Scholars handle the tension in different ways. Many conclude that Luke has blended separate events. Others propose solutions, such as an earlier term of office for Quirinius, or reading Luke's Greek as a registration held *before* Quirinius's. Either way, Luke's theological point is clear: Jesus is born while the empire is counting and taxing its subjects.", sources: ["Fitzmyer, *The Gospel According to Luke I–IX*, on 2:1–2."] },
          { kind: "history", text: "An inscription from Priene in Asia Minor, set up in 9 BCE, celebrates Augustus's birthday as the beginning of “good news” for the world and calls him a saviour. That is the same vocabulary the angel uses here.", sources: ["The Priene Calendar Inscription, *Orientis Graeci Inscriptiones Selectae* 458."] },
          { kind: "interp", text: "The Greek word in [[2:7]] that older English Bibles translated “inn” is *katalyma*. Luke uses the same word later for the guest room where Jesus eats the Last Supper ([[22:11]]). Some scholars argue that the family was staying in a crowded house. On that view, the manger was in the part of the house where animals were kept at night, not in a stable behind an inn.", sources: ["Kenneth E. Bailey, *Jesus Through Middle Eastern Eyes* (IVP Academic, 2008).", "Stephen C. Carlson, “The Accommodations of Joseph and Mary in Bethlehem,” *New Testament Studies* 56 (2010)."] }
        ]
      }
    },
    connections: [
      { ref: "1:30-33", text: "Gabriel's promise of David's throne begins to take shape in David's town." },
      { ref: "22:7-13", text: "The Bethlehem lodging and the Last Supper's guest room are the same Greek word." },
      { ref: "23:50-51", text: "Simeon and Anna were waiting for Israel's consolation and redemption. At the end, Joseph of Arimathea is waiting for the kingdom of God." },
      { ref: "24:21", text: "On the Emmaus road, two disciples say they had hoped Jesus would redeem Israel. Anna's language returns at the moment of disappointment." }
    ]
  },
  {
    n: 3, date: "2026-12-06", title: "John at the Jordan", start: [3, 1], end: [4, 13],
    intro: "John the Baptist calls Israel to change its ways, Jesus is baptized, Luke traces his family line back to Adam, and the devil tests him in the wilderness.",
    orientation: "Luke jumps ahead about eighteen years. He dates John's public work with a list of the powerful: the emperor, the governor Pilate, three regional rulers, and two high priests ([[3:1-2]]). Then God's word comes to none of them. It comes to John, in the wilderness.\n\nThe session narrows from a crowd to one person. It begins with John preaching to the crowds and moves to Jesus' baptism, then his genealogy, then Jesus alone in the desert for forty days. The question running through all of it is what kind of Son of God Jesus will be.",
    scenes: [
      { ref: "3:1-6", title: "The word comes to John", text: "Dated by the reigns of Tiberius, Pilate, Herod, Philip, and Lysanias, and the high priesthood of Annas and Caiaphas, John begins proclaiming a baptism of repentance. Luke quotes Isaiah's picture of a road made straight through the wilderness, so that all people will see God's salvation." },
      { ref: "3:7-14", title: "What should we do?", text: "John warns the crowds not to count on being Abraham's descendants. When they ask what to do, he gives practical answers: share your clothing and food. Tax collectors should collect no more than they're owed. Soldiers shouldn't extort money or make false accusations, and should be content with their pay." },
      { ref: "3:15-20", title: "Not the Messiah", text: "People wonder whether John might be the Messiah. He points to someone more powerful who will baptize with the Holy Spirit and fire. Luke then reports that Herod Antipas shut John up in prison for criticizing him." },
      { ref: "3:21-22", title: "Jesus' baptism", text: "After all the people have been baptized, Jesus is baptized too. While he is praying, the Spirit comes down on him in bodily form like a dove, and a voice from heaven calls him the beloved Son." },
      { ref: "3:23-38", title: "The genealogy", text: "Jesus is about thirty years old. Luke traces his ancestry backward through David and Abraham all the way to Adam, whom he calls the son of God." },
      { ref: "4:1-13", title: "Tested in the wilderness", text: "Full of the Spirit, Jesus is led into the wilderness for forty days. The devil tests him three times: with bread, with worldly power, and with a leap from the Temple. Jesus answers each test from Scripture. The devil leaves him until an opportune time." }
    ],
    question: "When the crowds ask John what they should do, his answers are concrete and almost ordinary: share your extra coat, don't overcharge, don't use your power to shake people down ([[3:10-14]]). Nobody is told to quit their job. Why do you think John's answers are so practical? If someone asked that question today, what would the equivalent answers be?",
    deeper: {
      questions: [
        "Luke reports that John is in prison ([[3:19-20]]) *before* he describes Jesus' baptism ([[3:21-22]]), and he never quite says who baptized Jesus. Why might Luke move John off the stage like this?",
        "Two of the devil's tests open by questioning whether Jesus really is the Son of God ([[4:3]], [[4:9]]). They come right after a genealogy that ends by calling Adam a son of God ([[3:38]]). What do you think is being tested: Jesus' power, his identity, or his trust?"
      ],
      note: {
        title: "John the Baptist outside the Bible",
        parts: [
          { kind: "history", text: "The Jewish historian Josephus mentions John the Baptist independently of the Gospels. He describes John as a good man who urged people to live justly and devoutly and to come for baptism. Josephus says Herod Antipas had John imprisoned and executed at the fortress of Machaerus because he feared John's hold on the crowds might lead to an uprising. Luke gives a different reason that is compatible with it: John's public criticism of Herod ([[3:19]]). Most historians count John's ministry and execution among the best-attested facts in this part of the story.", sources: ["Josephus, *Jewish Antiquities* 18.5.2 (18.116–119)."] },
          { kind: "history", text: "The fifteenth year of Tiberius ([[3:1]]) falls around 28–29 CE, depending on how the years of his reign are counted.", sources: ["Fitzmyer, *The Gospel According to Luke I–IX*, on 3:1–2."] },
          { kind: "interp", text: "Many readers see Jesus' forty days in the wilderness as an echo of Israel's forty years in the desert. All three of Jesus' answers to the devil come from Deuteronomy, a book set during those years. On this reading, Jesus stays faithful in the same kinds of tests where the people of Israel failed.", sources: ["Green, *The Gospel of Luke*, on 4:1–13."] }
        ]
      }
    },
    connections: [
      { ref: "22:3", text: "The devil leaves until an opportune time ([[4:13]]). Satan reappears in the story when he enters Judas." },
      { ref: "7:18-23", text: "From prison, John sends messengers to ask whether Jesus really is the one." },
      { ref: "9:7-9", text: "Herod, who imprisoned John, later wonders who Jesus is." },
      { ref: "23:35-39", text: "At the cross, three voices taunt Jesus to save himself, echoing the devil's three tests." }
    ]
  },
  {
    n: 4, date: "2026-12-07", title: "Good News in Nazareth", start: [4, 14], end: [5, 16],
    intro: "Jesus announces his mission in his hometown synagogue and is nearly thrown off a cliff, then heals in Capernaum and calls his first followers.",
    orientation: "Luke moves a scene to the front. Mark and Matthew place Jesus' rejection at Nazareth later in their accounts. Luke opens Jesus' public ministry with it, like a mission statement. Everything Jesus does for the rest of the Gospel can be measured against the passage he reads from Isaiah here.\n\nAfter Nazareth comes a sample of his work in Capernaum: teaching, driving out a demon, healing Simon's mother-in-law, and healing crowds at sunset. Then, by the lake, Simon has an experience that changes his life.",
    scenes: [
      { ref: "4:14-30", title: "The sermon at Nazareth", text: "Back in Galilee in the power of the Spirit, Jesus is praised everywhere. In his hometown synagogue he reads from Isaiah: good news to the poor, release for captives, sight for the blind, the year of the Lord's favour. He says it is fulfilled today. The admiration turns to fury when he recalls that Elijah and Elisha helped foreigners. The crowd drives him to the edge of a cliff, but he passes through the middle of them and goes on his way." },
      { ref: "4:31-37", title: "Authority in Capernaum", text: "In the Capernaum synagogue, a demon cries out that it knows who Jesus is. Jesus silences it and drives it out, and people are amazed at the authority of his word." },
      { ref: "4:38-41", title: "Simon's mother-in-law and the sunset crowd", text: "Jesus rebukes a high fever, and Simon's mother-in-law gets up and serves them. At sunset people bring all their sick, and he lays his hands on each one." },
      { ref: "4:42-44", title: "Other towns too", text: "The crowds try to keep him in Capernaum, but he says he must announce the kingdom of God in other towns as well." },
      { ref: "5:1-11", title: "The catch of fish", text: "Jesus teaches from Simon's boat, then tells him to let down his nets after a night of catching nothing. The catch nearly sinks two boats. Simon falls at Jesus' knees and asks him to leave, because he is a sinful man. Jesus tells him not to be afraid, because from now on he will be catching people. They leave everything and follow." },
      { ref: "5:12-16", title: "A man with leprosy", text: "A man covered with a skin disease asks to be made clean, if Jesus is willing. Jesus touches him, and he is cleansed. Jesus sends him to the priest. His fame spreads, and he often withdraws to deserted places to pray." }
    ],
    question: "In Nazareth the crowd is impressed with Jesus at first ([[4:22]]). The mood turns when he reminds them that Elijah was sent to a widow in Sidon and Elisha healed Naaman the Syrian: both foreigners, not people from Israel ([[4:25-29]]). Why would that make a hometown crowd angry enough to try to kill him? Do you recognize a version of that reaction today?",
    deeper: {
      questions: [
        "After a huge catch of fish, Simon doesn't thank Jesus. He asks him to go away, because he is a sinful man ([[5:8]]). Why would a miracle make someone feel unworthy instead of lucky?",
        "Jesus could have healed the man with leprosy with a word, as he does elsewhere. Instead he reaches out and touches him ([[5:13]]). What does the touch add?"
      ],
      note: {
        title: "Synagogues and the Isaiah scroll",
        parts: [
          { kind: "history", text: "Archaeologists have found first-century buildings used as synagogues in Galilee and Judea, including at Magdala (discovered in 2009) and at Gamla. Public reading and explanation of Scripture were at the centre of synagogue gatherings. Luke's scene, with a scroll handed to Jesus and Jesus sitting down to teach, fits what is known. Many details of how services were ordered come from later sources, though.", sources: ["Lee I. Levine, *The Ancient Synagogue: The First Thousand Years*, 2nd ed. (Yale University Press, 2005)."] },
          { kind: "interp", text: "The passage Jesus reads combines Isaiah 61:1–2 with a line from Isaiah 58:6. It stops just before Isaiah's next phrase, about a day of God's vengeance. Many interpreters connect “the year of the Lord's favour” with the Jubilee year of Leviticus 25, when debts were cancelled and land was returned. They read the sermon as a promise of release that is both spiritual and social.", sources: ["Sharon H. Ringe, *Jesus, Liberation, and the Biblical Jubilee* (Fortress, 1985).", "Green, *The Gospel of Luke*, on 4:16–30."] }
        ]
      }
    },
    connections: [
      { ref: "7:22", text: "When John's messengers ask if Jesus is the one, his answer echoes the Nazareth reading." },
      { ref: "17:11-19", text: "Another foreigner healed of a skin disease, like Naaman: the Samaritan who comes back to give thanks." },
      { ref: "22:31-32", text: "Simon, called here, is later warned, prayed for, and told he will turn back." },
      { ref: "24:44-47", text: "The Gospel ends with Jesus again explaining what Scripture says about him, and with the message going to all nations." }
    ]
  },
  {
    n: 5, date: "2026-12-08", title: "Questions at the Table", start: [5, 17], end: [6, 16],
    intro: "A paralyzed man comes through the roof, a tax collector throws a party, and arguments over forgiveness, fasting, and the Sabbath lead up to Jesus choosing the Twelve.",
    orientation: "Jesus' reputation now draws Pharisees and teachers of the law from every village in Galilee and Judea, and from Jerusalem too ([[5:17]]). This session is a chain of five disputes, each built around a question. Who can forgive sins? Why eat with tax collectors? Why don't your disciples fast? Why break the Sabbath? Is it right to heal on the Sabbath?\n\nThe tension rises from muttering to fury ([[6:11]]). Then Jesus spends a night in prayer and chooses twelve apostles. Luke already labels one of them a traitor.",
    scenes: [
      { ref: "5:17-26", title: "Through the roof", text: "Friends lower a paralyzed man through the roof tiles. Seeing their faith, Jesus tells the man his sins are forgiven. The religious experts object that only God can forgive sins. Jesus heals the man to show that the Son of Man has authority to forgive." },
      { ref: "5:27-32", title: "Levi's banquet", text: "Jesus calls Levi, a tax collector, who leaves everything and throws a large banquet. Critics complain that Jesus eats with tax collectors and sinners. Jesus answers that it's the sick who need a doctor, not the healthy." },
      { ref: "5:33-39", title: "New wine", text: "Asked why his disciples eat and drink while others fast, Jesus says wedding guests don't fast while the bridegroom is with them, though days are coming when they will. Then come images of patches and wineskins, and a wry remark that people who have drunk old wine prefer it." },
      { ref: "6:1-5", title: "Grain on the Sabbath", text: "On a Sabbath, the disciples pick heads of grain and rub them in their hands. Jesus points to David eating the sacred bread and calls the Son of Man lord of the Sabbath." },
      { ref: "6:6-11", title: "A withered hand", text: "In a synagogue on the Sabbath, with critics watching, Jesus asks whether it is lawful to do good or to do harm, to save life or to destroy it. He heals a man's withered right hand, and his opponents are filled with fury." },
      { ref: "6:12-16", title: "The Twelve", text: "After praying all night on a mountain, Jesus chooses twelve apostles. Luke lists them, ending with Judas Iscariot, who became a traitor." }
    ],
    question: "When the paralyzed man is lowered through the roof, Luke says Jesus saw *their* faith ([[5:20]]), meaning the friends' faith, and then forgave the man. The man himself says nothing before he is healed. What do you make of someone being helped because of other people's faith or effort? Have you ever been carried by someone else when you couldn't carry yourself?",
    deeper: {
      questions: [
        "After the sayings about wine and wineskins, Jesus observes that people who have drunk old wine don't want the new; they say the old is good ([[5:39]]). Only Luke includes this line. Is it a criticism, a joke, or a sympathetic remark about people who resist change?",
        "In the synagogue, Jesus turns a legal question into a moral one: doing good or harm, saving life or destroying it ([[6:9]]). Is that a fair way to frame the argument, or does it make the other side's position sound worse than it was?"
      ],
      note: {
        title: "Tax collectors and the Sabbath",
        parts: [
          { kind: "history", text: "In Galilee under Herod Antipas, local operators bid for the right to collect tolls and customs duties. They profited from whatever they could collect beyond their contract. They were widely associated with dishonesty and with cooperating with those in power, which is why the Gospels often pair them with “sinners.”", sources: ["John R. Donahue, “Tax Collectors and Sinners: An Attempt at Identification,” *Catholic Biblical Quarterly* 33 (1971)."] },
          { kind: "history", text: "Jewish groups of the time disagreed about what counted as work on the Sabbath. The Mishnah, compiled around 200 CE, lists thirty-nine categories of forbidden labour, including reaping and threshing. Rubbing grain in the hands could fall under those headings. Because the Mishnah comes later than Jesus, it shows the kind of reasoning involved rather than the exact rules followed in his day.", sources: ["Mishnah, *Shabbat* 7:2.", "E. P. Sanders, *Jewish Law from Jesus to the Mishnah* (SCM, 1990)."] },
          { kind: "interp", text: "Luke repeatedly shows Jesus praying before turning points: at his baptism ([[3:21]]), before choosing the Twelve ([[6:12]]), before Peter's confession ([[9:18]]), at the transfiguration ([[9:28-29]]), and on the Mount of Olives ([[22:41-44]]). Many readers count prayer among Luke's signature themes.", sources: ["Green, *The Gospel of Luke*."] }
        ]
      }
    },
    connections: [
      { ref: "15:1-2", text: "The complaint about eating with sinners returns, and Jesus answers it with the parables of the lost sheep, coin, and son." },
      { ref: "19:1-10", text: "Another tax collector, Zacchaeus, hosts Jesus." },
      { ref: "13:10-17", text: "Another Sabbath healing in a synagogue, and another indignant official." },
      { ref: "22:47-48", text: "Judas, listed here as the one who became a traitor, carries out the betrayal." }
    ]
  },
  {
    n: 6, date: "2026-12-09", title: "Blessings and Woes", start: [6, 17], end: [7, 17],
    intro: "On a level place Jesus blesses the poor and warns the rich, tells his followers to love their enemies, then heals a centurion's slave and raises a widow's son.",
    orientation: "Having chosen the Twelve, Jesus comes down from the mountain and stands on a level place among a huge crowd, with people from as far away as Tyre and Sidon. What follows is Luke's version of the teaching many people know from Matthew's Sermon on the Mount. It's shorter and blunter: four blessings, each matched by a woe.\n\nThen Luke shows two scenes of mercy toward people outside the inner circle. One is a Roman officer who never meets Jesus face to face. The other is a grieving widow who never asks for anything.",
    scenes: [
      { ref: "6:17-19", title: "A crowd on the plain", text: "People come from Judea, Jerusalem, and the coast of Tyre and Sidon to hear him and be healed. Power goes out from him and heals them all." },
      { ref: "6:20-26", title: "Blessings and woes", text: "Jesus calls the poor, the hungry, the weeping, and the hated blessed. He pronounces woe on the rich, the full, those who laugh now, and those everyone speaks well of." },
      { ref: "6:27-36", title: "Love your enemies", text: "Do good to those who hate you, bless those who curse you, give to everyone who asks, and lend without expecting anything back. Be merciful, just as your Father is merciful." },
      { ref: "6:37-42", title: "Don't judge", text: "Forgive, and you will be forgiven; the measure you give will be the measure you get. Deal with the log in your own eye before the speck in your neighbour's." },
      { ref: "6:43-49", title: "Fruit and foundations", text: "A tree is known by its fruit. Why call Jesus Lord and not do what he says? Whoever acts on his words is like a house built on rock." },
      { ref: "7:1-10", title: "The centurion's slave", text: "A centurion in Capernaum sends Jewish elders, and then friends, to ask Jesus to heal his slave. His message says he is not worthy to have Jesus under his roof. Jesus is amazed and says he hasn't found such faith even in Israel. The slave is healed." },
      { ref: "7:11-17", title: "The widow's son at Nain", text: "Jesus meets a funeral procession for a widow's only son. Moved with compassion, he tells her not to weep, touches the bier, and raises the young man, then gives him back to his mother. People say a great prophet has appeared among them." }
    ],
    question: "Luke's blessings come paired with woes: poor and rich, hungry and full, weeping and laughing ([[6:20-26]]). Most of us are probably closer to the full and laughing side than the hungry side. How do you hear these words? As comfort, a warning, a prediction about the future, or a call to change something now?",
    deeper: {
      questions: [
        "The centurion never meets Jesus, and two groups speak for him in different ways. The elders say he deserves help ([[7:4-5]]); his own message says he isn't worthy ([[7:6-7]]). What does each description tell you about him? Why does Jesus praise his faith?",
        "At Nain, nobody asks Jesus for anything. Luke says Jesus saw the widow, had compassion on her, and spoke to her first ([[7:13]]). How is this different from the healings that begin with a request?"
      ],
      note: {
        title: "Patrons, centurions, and widows",
        parts: [
          { kind: "history", text: "Roman society ran on patronage. Wealthy benefactors paid for buildings and granted favours, and in return they received honour and loyalty. The centurion's gift of a synagogue ([[7:5]]) fits this pattern. In Galilee at this time, a centurion would most likely have served Herod Antipas, whose troops were organized along Roman lines, rather than a Roman legion.", sources: ["Richard P. Saller, *Personal Patronage under the Early Empire* (Cambridge University Press, 1982).", "Fitzmyer, *The Gospel According to Luke I–IX*, on 7:2."] },
          { kind: "interp", text: "In the biblical world, a widow without a son often had little economic security. Many interpreters read Jesus giving the young man back to his mother ([[7:15]]) as restoring her livelihood as well as her child. The scene also echoes Elijah raising a widow's son in 1 Kings 17, the same prophet Jesus mentioned at Nazareth.", sources: ["Green, *The Gospel of Luke*, on 7:11–17."] },
          { kind: "history", text: "Luke's sermon on the plain and Matthew's Sermon on the Mount (Matthew 5–7) share a great deal of material. Most scholars think both writers drew on a common collection of sayings, usually called “Q.” A significant minority argue that Luke knew Matthew's Gospel and reworked it.", sources: ["Mark Goodacre, *The Case Against Q* (Trinity Press International, 2002)."] }
        ]
      }
    },
    connections: [
      { ref: "1:51-53", text: "Mary's song had already announced this reversal of rich and poor." },
      { ref: "16:19-31", text: "The parable of the rich man and Lazarus acts out the blessings and woes as a story." },
      { ref: "4:25-27", text: "At Nazareth, Jesus cited Elijah's help for a widow and Elisha's healing of a foreign soldier. In this session he does both kinds of thing." },
      { ref: "23:34", text: "On the cross, Jesus prays for those crucifying him, practising the love of enemies he taught here. Some manuscripts lack this verse." }
    ]
  },
  {
    n: 7, date: "2026-12-10", title: "Two Debtors and a Dinner", start: [7, 18], end: [8, 21],
    intro: "John the Baptist sends a question from prison, an uninvited woman interrupts a dinner party, and Jesus tells the parable of the sower.",
    orientation: "The last session ended with crowds calling Jesus a great prophet. Now John, in prison, isn't so sure. His question opens a section about how people respond to Jesus: some welcome him and some don't; some listen and some don't.\n\nAt the centre is a dinner at the home of Simon, a Pharisee, where a woman known as a sinner does something extravagant and embarrassing. Luke follows it with a short note about the women who funded Jesus' work, and with parables about hearing well.",
    scenes: [
      { ref: "7:18-23", title: "John's question", text: "John sends two disciples to ask whether Jesus is the one who is to come or whether they should wait for someone else. Jesus heals many people. Then he tells them to report what they've seen: the blind see, the lame walk, the dead are raised, and the poor hear good news." },
      { ref: "7:24-35", title: "Jesus on John", text: "Jesus calls John more than a prophet. He compares his generation to children in the marketplace who won't join any game. They said John had a demon because he fasted, and they call Jesus a glutton and a drunkard because he eats and drinks." },
      { ref: "7:36-50", title: "The woman at Simon's dinner", text: "At a Pharisee's dinner, a woman known in the city as a sinner weeps over Jesus' feet, wipes them with her hair, kisses them, and anoints them with ointment. Simon thinks that a real prophet would know what kind of woman she is. Jesus tells a parable about two debtors and contrasts Simon's welcome with hers. He tells her that her sins are forgiven and that her faith has saved her." },
      { ref: "8:1-3", title: "The women who travel with him", text: "Jesus travels through the towns with the Twelve and several women: Mary Magdalene, Joanna, Susanna, and many others. They support the group out of their own resources." },
      { ref: "8:4-15", title: "The sower", text: "Seed falls on a path, on rock, among thorns, and on good soil. Jesus explains that the seed is the word of God and the soils are different ways of hearing it." },
      { ref: "8:16-18", title: "A lamp on a stand", text: "Nothing hidden will stay hidden, so pay attention to how you listen." },
      { ref: "8:19-21", title: "Jesus' family", text: "Told that his mother and brothers are outside, Jesus says his mother and brothers are those who hear God's word and do it." }
    ],
    question: "At the dinner, Jesus turns toward the woman but speaks to Simon, asking whether he sees her ([[7:44]]). Then he lists everything Simon didn't do as host, and everything she did ([[7:44-46]]). Simon has been looking at her the whole time. What do you think Jesus means by asking whether he *sees* her? Who in your world is easy to look at without really seeing?",
    deeper: {
      questions: [
        "The parable of the two debtors ([[7:41-43]]) suggests that the one forgiven more will love more. Does that mean people with bigger sins have an advantage? How do you think Simon heard the story?",
        "John leaped in the womb when Jesus' mother arrived ([[1:41]]), and now he asks whether Jesus is really the one ([[7:19]]). How do you read John's doubt? Is it a failure of faith, or an honest question from a man in prison?"
      ],
      note: {
        title: "Who was the woman, and who was Mary Magdalene?",
        parts: [
          { kind: "history", text: "Luke doesn't name the woman at Simon's dinner. Mary Magdalene is introduced immediately afterward as a woman from whom seven demons had gone out ([[8:2]]), and nothing in Luke says the two are the same person. The idea that Mary Magdalene was a reformed prostitute spread in Western Christianity after a sermon by Pope Gregory the Great in 591, which treated the sinful woman, Mary of Bethany, and Mary Magdalene as one person. Most modern scholars treat them as separate women, and so did the Catholic Church's 1969 calendar reform.", sources: ["Gregory the Great, *Homily* 33 (591 CE).", "Jane Schaberg, *The Resurrection of Mary Magdalene* (Continuum, 2002)."] },
          { kind: "history", text: "At formal meals, guests reclined on couches or cushions, leaning on one elbow with their feet stretched away from the table. That explains how a woman could stand behind Jesus at his feet ([[7:38]]).", sources: ["Dennis E. Smith, *From Symposium to Eucharist: The Banquet in the Early Christian World* (Fortress, 2003)."] },
          { kind: "interp", text: "Joanna, the wife of Chuza, a manager in Herod's household ([[8:3]]), appears again at the empty tomb ([[24:10]]). Some scholars suggest that women like her stand behind some of Luke's material. One example is his reports of what happened inside Herod's court.", sources: ["Richard Bauckham, *Gospel Women: Studies of the Named Women in the Gospels* (Eerdmans, 2002)."] }
        ]
      }
    },
    connections: [
      { ref: "4:18-19", text: "Jesus' answer to John's messengers echoes the passage he read at Nazareth." },
      { ref: "11:27-28", text: "Jesus again redefines family and blessing around hearing and keeping God's word." },
      { ref: "24:10", text: "Mary Magdalene and Joanna are among the women at the empty tomb." },
      { ref: "15:1-2", text: "Welcoming sinners at table draws criticism again." }
    ]
  },
  {
    n: 8, date: "2026-12-11", title: "Who Is This?", start: [8, 22], end: [9, 17],
    intro: "Jesus calms a storm, frees a man called Legion, heals a woman and raises a girl, sends out the Twelve, and feeds five thousand people while Herod wonders who he is.",
    orientation: "This session is a run of wonders, and one question runs through it. After the storm, the disciples ask who this is that even wind and water obey him ([[8:25]]). A few scenes later Herod Antipas asks the same thing ([[9:9]]). Luke is building toward the answer Peter gives in the next session.\n\nThe settings shift from the lake to Gentile territory across the water, then back to a crowded street, then out to a deserted place near Bethsaida. In each one, Jesus' power reaches someone in a hopeless situation.",
    scenes: [
      { ref: "8:22-25", title: "The storm", text: "A storm swamps the boat while Jesus sleeps. When they wake him, he rebukes the wind and waves, then asks his disciples where their faith is. Afraid and amazed, they wonder who he is." },
      { ref: "8:26-39", title: "Legion", text: "In the country of the Gerasenes, a naked man living among the tombs is possessed by many demons, who give their name as Legion. Jesus lets them enter a herd of pigs, which rush into the lake. The townspeople find the man clothed and in his right mind, sitting at Jesus' feet, and they ask Jesus to leave. Jesus sends the man home to tell what God has done for him." },
      { ref: "8:40-56", title: "Jairus's daughter and the woman who touched his cloak", text: "Jairus, a synagogue leader, begs Jesus to come to his dying twelve-year-old daughter. On the way, a woman who has been bleeding for twelve years touches Jesus' cloak and is healed. Jesus insists on knowing who touched him. Word comes that the girl has died, but Jesus goes anyway. He takes her hand, and she gets up." },
      { ref: "9:1-6", title: "The Twelve sent out", text: "Jesus gives the Twelve power over demons and diseases and sends them out to announce the kingdom and heal, taking nothing for the journey." },
      { ref: "9:7-9", title: "Herod's question", text: "Herod Antipas hears rumours that John has been raised or that Elijah has appeared. He had John beheaded, so who is this? He tries to see Jesus." },
      { ref: "9:10-17", title: "Five thousand fed", text: "The apostles come back. Near Bethsaida, Jesus tells them to feed the crowd themselves. He takes five loaves and two fish, blesses and breaks them, and everyone eats. Twelve baskets of leftovers are gathered." }
    ],
    question: "The woman who touches Jesus' cloak is already healed, so she could slip away. Instead Jesus stops the whole crowd to ask who touched him, and she ends up telling her story in front of everyone ([[8:45-48]]). Why do you think Jesus makes it public? Is that kind, or uncomfortable? Notice the number twelve in both stories ([[8:42-43]]). Does that pairing mean anything to you?",
    deeper: {
      questions: [
        "The healed man from the tombs wants to go with Jesus, but Jesus sends him home to tell what God has done ([[8:38-39]]). Meanwhile the townspeople, who have just seen a miracle, ask Jesus to leave ([[8:37]]). Why might a miracle make people afraid instead of grateful?",
        "The disciples want to send the crowd away, and Jesus tells them to give the people something to eat themselves ([[9:13]]). What do you make of Jesus handing the problem back to them?"
      ],
      note: {
        title: "Purity, pigs, and Gentile country",
        parts: [
          { kind: "history", text: "Leviticus treats a woman with an ongoing flow of blood as ritually impure and says that what she touches becomes impure too (Leviticus 15:25–30). Some scholars caution against overstating this. Ritual impurity was common, temporary, and not a sin, and Luke never mentions impurity in this scene. Popular readings that picture her as a complete outcast may say more about later assumptions than about first-century Judaism.", sources: ["Leviticus 15:25–30.", "Amy-Jill Levine, *The Misunderstood Jew* (HarperSanFrancisco, 2006)."] },
          { kind: "history", text: "Ancient manuscripts disagree about where the Legion story happens: among the Gerasenes, the Gadarenes, or the Gergesenes. The city of Gerasa lay far from the lake, which is probably why scribes changed the name. Either way, the region was largely Gentile, which explains the herd of pigs. A Roman legion had several thousand soldiers.", sources: ["Bruce M. Metzger, *A Textual Commentary on the Greek New Testament*, 2nd ed. (Deutsche Bibelgesellschaft, 1994), on Luke 8:26."] },
          { kind: "interp", text: "Some interpreters read the name Legion and the drowning of the herd as a coded protest against Roman occupation. Others think that reads too much into a word that simply meant a great many.", sources: ["Green, *The Gospel of Luke*, on 8:26–39."] }
        ]
      }
    },
    connections: [
      { ref: "9:18-20", text: "Herod's question about who Jesus is gets Peter's answer in the next session." },
      { ref: "23:8-12", text: "Herod finally sees Jesus, at his trial." },
      { ref: "22:19", text: "The four actions at the feeding (take, bless, break, give) return at the Last Supper…" },
      { ref: "24:30-31", text: "…and at Emmaus, where the disciples recognize Jesus in the breaking of the bread." },
      { ref: "10:39", text: "Like the healed man ([[8:35]]), Mary sits at Jesus' feet." }
    ]
  },
  {
    n: 9, date: "2026-12-12", title: "Toward Jerusalem", start: [9, 18], end: [9, 62],
    intro: "Peter calls Jesus the Messiah, Jesus predicts his suffering, three disciples see him transfigured, and he sets out for Jerusalem.",
    orientation: "This is the hinge of Luke's Gospel. The question of who Jesus is finally gets an answer: God's Messiah ([[9:20]]). Jesus immediately redefines what that means: suffering, rejection, death, and resurrection. And anyone who would follow him must take up the cross daily.\n\nAt [[9:51]] the story turns. Jesus resolutely sets out for Jerusalem, and almost everything from here through chapter 19 happens on the way. Scholars call it Luke's travel narrative. The first stop, a Samaritan village, goes badly.",
    scenes: [
      { ref: "9:18-22", title: "Who do you say I am?", text: "After praying alone, Jesus asks who the crowds say he is, and then who the disciples say he is. Peter answers that he is God's Messiah. Jesus orders them to tell no one. He predicts that the Son of Man must suffer, be killed, and be raised on the third day." },
      { ref: "9:23-27", title: "Take up the cross daily", text: "Anyone who wants to follow him must deny themselves and take up their cross daily. Whoever tries to save their life will lose it. What good is it to gain the whole world and lose yourself?" },
      { ref: "9:28-36", title: "The transfiguration", text: "On a mountain, while Jesus is praying, his face changes and his clothes become dazzling white. Moses and Elijah talk with him about the departure (Greek *exodos*) he will accomplish in Jerusalem. A voice from a cloud calls him the chosen Son and tells them to listen to him." },
      { ref: "9:37-45", title: "A boy healed, a warning repeated", text: "The next day Jesus heals a boy his disciples couldn't help. While everyone marvels, he tells the disciples again that he will be betrayed. They don't understand and are afraid to ask him about it." },
      { ref: "9:46-50", title: "Who is greatest?", text: "The disciples argue about which of them is the greatest. Jesus stands a child beside him and says that whoever welcomes the least is great. He tells John not to stop an outsider who is driving out demons in his name." },
      { ref: "9:51-56", title: "Setting out for Jerusalem", text: "As the time approaches for him to be taken up, Jesus sets out for Jerusalem. A Samaritan village refuses to receive him. James and John offer to call down fire from heaven, and Jesus rebukes them." },
      { ref: "9:57-62", title: "Would-be followers", text: "Three people talk about following him. Jesus warns that he has nowhere to lay his head, that proclaiming the kingdom can't wait, and that no one who looks back after putting a hand to the plough is fit for the kingdom." }
    ],
    question: "When a Samaritan village won't welcome Jesus, James and John ask whether they should call down fire from heaven on it ([[9:54]]). Jesus rebukes *them*, not the village ([[9:55]]). In Luke's next two Samaritan stories, a Samaritan is the hero ([[10:33]]) and a Samaritan is the only one who comes back to give thanks ([[17:16]]). What is Luke doing with Samaritans? Have you ever wanted fire to fall on people who rejected you?",
    deeper: {
      questions: [
        "Peter gets the title right ([[9:20]]), but the disciples still don't understand what it means ([[9:45]]), and right away they argue about who is the greatest ([[9:46]]). Can someone be right about Jesus and still miss the point? What would that look like?",
        "Only Luke says the cross must be taken up *daily* ([[9:23]]). How does that one word change the meaning of the saying?"
      ],
      note: {
        title: "Who were the Samaritans?",
        parts: [
          { kind: "history", text: "Samaritans lived in the hill country between Galilee and Judea. They worshipped the God of Israel and accepted the five books of Moses as Scripture, but they held that the true place of worship was Mount Gerizim, not Jerusalem. Their temple on Gerizim was destroyed by the Judean ruler John Hyrcanus in the late second century BCE. Hostility ran deep. Josephus reports that during Jesus' childhood, Samaritans scattered human bones in the Jerusalem Temple during Passover. Around 52 CE, Galilean pilgrims travelling to Jerusalem through Samaria were attacked and killed.", sources: ["Josephus, *Jewish Antiquities* 13.9.1 (the Gerizim temple destroyed); 18.2.2 (bones in the Temple); 20.6.1 (pilgrims killed).", "Reinhard Pummer, *The Samaritans: A Profile* (Eerdmans, 2016)."] },
          { kind: "interp", text: "The Greek word in [[9:31]] usually translated “departure” is *exodos*. Many interpreters hear an echo of Moses leading Israel out of Egypt: Jesus' death and resurrection in Jerusalem will be a new exodus.", sources: ["Green, *The Gospel of Luke*, on 9:28–36."] }
        ]
      }
    },
    connections: [
      { ref: "9:7-9", text: "Herod's question about who Jesus is now gets Peter's answer." },
      { ref: "10:30-37", text: "The Samaritan who stops on the Jericho road." },
      { ref: "22:24-27", text: "The argument about greatness breaks out again at the Last Supper." },
      { ref: "24:4", text: "Two men in dazzling clothes appear again, this time at the empty tomb." }
    ]
  },
  {
    n: 10, date: "2026-12-13", title: "The Neighbour Question", start: [10, 1], end: [11, 13],
    intro: "Jesus sends out a larger group of messengers, tells the parable of the Good Samaritan, visits Martha and Mary, and teaches his disciples to pray.",
    orientation: "On the road to Jerusalem, Jesus widens his mission beyond the Twelve and sends out a larger group in pairs. Then comes the most famous story in Luke. An expert in the law asks what he must do to inherit eternal life, and the conversation becomes a parable that has shaped how people think about neighbours ever since.\n\nThe session ends with two lessons, one about listening (at Martha and Mary's house) and one about asking (the Lord's Prayer and the friend at midnight).",
    scenes: [
      { ref: "10:1-12", title: "Messengers sent ahead", text: "Jesus sends a larger group of disciples ahead of him in pairs. They are to carry no purse, accept hospitality, heal the sick, and announce that God's kingdom has come near. Manuscripts differ on whether the group numbers seventy or seventy-two; check your translation's footnote." },
      { ref: "10:13-16", title: "Woe to unresponsive towns", text: "Chorazin, Bethsaida, and Capernaum saw his deeds and didn't change; Tyre and Sidon would have." },
      { ref: "10:17-24", title: "The return and Jesus' joy", text: "The messengers return thrilled that even demons obeyed them. Jesus says he watched Satan fall like lightning, but tells them to rejoice instead that their names are written in heaven. He rejoices in the Holy Spirit that God has revealed these things to infants rather than to the wise." },
      { ref: "10:25-37", title: "The Good Samaritan", text: "A lawyer asks what he must do to inherit eternal life and agrees that the law says to love God and neighbour. Wanting to justify himself, he asks who his neighbour is. Jesus tells of a man beaten on the Jericho road. A priest and a Levite pass him by. A Samaritan rescues him at great cost." },
      { ref: "10:38-42", title: "Martha and Mary", text: "Martha welcomes Jesus and is distracted by all the serving, while her sister Mary sits at his feet and listens. When Martha complains, Jesus says Mary has chosen the better part." },
      { ref: "11:1-4", title: "Teach us to pray", text: "A disciple asks Jesus to teach them to pray, as John taught his disciples. Jesus gives a short prayer: that God's name be honoured and his kingdom come; for daily bread; for forgiveness as we forgive others; and not to be brought to the time of trial." },
      { ref: "11:5-13", title: "Ask, seek, knock", text: "A friend gets bread at midnight because he keeps asking. If human parents know how to give good gifts to their children, how much more will the Father give the Holy Spirit to those who ask him?" }
    ],
    question: "The lawyer asks Jesus who his neighbour is ([[10:29]]). At the end of the story, Jesus asks him a different question: which of the three *became* a neighbour to the man who was attacked ([[10:36]])? How does that change what the lawyer is being asked to do? And notice his answer. He won't say “the Samaritan”; he calls him only the one who showed mercy ([[10:37]]). Why not?",
    deeper: {
      questions: [
        "Martha is doing what a good host was expected to do, and Jesus gently corrects her ([[10:40-42]]). Is the story unfair to Martha? What is the better part Mary chose, and can someone who has to do the serving ever choose it too?",
        "The prayer Jesus teaches ([[11:2-4]]) asks for bread for each day and links our being forgiven to our forgiving others. It's shorter than the version many people learned, which comes from Matthew 6. What do you notice when you read Luke's version slowly?"
      ],
      note: {
        title: "The Jericho road, priests, and Levites",
        parts: [
          { kind: "history", text: "The road from Jerusalem down to Jericho runs about 27 kilometres and drops roughly a kilometre in elevation through desert hills. Jerusalem sits about 750 metres above sea level, and Jericho about 250 metres below it. It was a lonely road where an attack was easy to believe. Priests served in the Temple in rotation, and Levites were a lower order of Temple assistants. Both would have had reason to travel this road.", sources: ["Joseph A. Fitzmyer, *The Gospel According to Luke X–XXIV*, Anchor Bible 28A (Doubleday, 1985), on 10:30–35."] },
          { kind: "interp", text: "Many sermons explain that the priest and the Levite passed by to avoid touching a corpse and becoming ritually impure. Luke gives no reason. Some scholars note that both men are going *down* from Jerusalem, away from Temple service, and that Jewish law put saving a life ahead of purity concerns. They argue that the purity explanation lets the passers-by off too easily and can feed unfair stereotypes of Judaism.", sources: ["Amy-Jill Levine, *Short Stories by Jesus* (HarperOne, 2014)."] },
          { kind: "interp", text: "Given the real hostility between Jews and Samaritans (see the note in Session 9), a Samaritan hero would have shocked Jesus' audience. It's a little like a story today in which the hero comes from a group the listener resents or fears.", sources: [] }
        ]
      }
    },
    connections: [
      { ref: "9:51-56", text: "Just before this, a Samaritan village turned Jesus away, and James and John wanted to destroy it." },
      { ref: "18:18-23", text: "A rich ruler asks the very same question about inheriting eternal life, and his story ends differently." },
      { ref: "8:35", text: "Like the healed man from the tombs, Mary sits at Jesus' feet, the posture of a disciple." },
      { ref: "22:40", text: "On the Mount of Olives, Jesus tells his disciples to pray that they not come into the time of trial, the last line of this prayer." }
    ]
  },
  {
    n: 11, date: "2026-12-14", title: "Signs, Woes, and Sparrows", start: [11, 14], end: [12, 12],
    intro: "Jesus is accused of working for Satan, refuses to give a sign, criticizes religious leaders at a dinner, and tells his followers not to be afraid.",
    orientation: "Opposition grows in this session. After an exorcism, some say Jesus is in league with Beelzebul, the ruler of demons, and others demand a sign from heaven. Jesus answers sharply. Then, as a dinner guest in a Pharisee's home, he delivers a series of woes against Pharisees and experts in the law. Afterward, Luke says, they begin watching him closely and waiting to catch him out ([[11:53-54]]).\n\nThis is a hard session for anyone who loves religious institutions, and an easy one to misuse. Read it as an argument *inside* Judaism, made by a Jewish teacher. Then notice how it ends: thousands are crowding around, and Jesus tells his friends not to be afraid.",
    scenes: [
      { ref: "11:14-23", title: "Beelzebul", text: "After Jesus drives out a demon, some say he does it by Beelzebul's power. He answers that a divided kingdom falls. If he drives out demons by the finger of God, then God's kingdom has arrived, and a stronger man has overpowered the strong man." },
      { ref: "11:24-26", title: "The empty house", text: "An evicted unclean spirit returns with seven worse ones to a house that has been swept clean but left empty." },
      { ref: "11:27-28", title: "Blessed is the womb", text: "A woman in the crowd calls Jesus' mother blessed. He answers that those who hear God's word and keep it are blessed." },
      { ref: "11:29-32", title: "The sign of Jonah", text: "This generation wants a sign, and the only sign will be Jonah's. The queen of the South and the people of Nineveh will judge it, because something greater than Solomon and Jonah is here." },
      { ref: "11:33-36", title: "The lamp of the body", text: "Your eye is the lamp of your body, so make sure the light in you isn't darkness." },
      { ref: "11:37-44", title: "Woes to the Pharisees", text: "At a Pharisee's dinner, Jesus doesn't wash before eating, and his host is surprised. Jesus criticizes cleaning the outside while ignoring greed inside, tithing herbs while neglecting justice and the love of God, and loving the best seats." },
      { ref: "11:45-54", title: "Woes to the lawyers", text: "An expert in the law says Jesus is insulting them too. Jesus says they load burdens on others, build tombs for the prophets their ancestors killed, and take away the key of knowledge. Afterward the opposition turns hostile." },
      { ref: "12:1-12", title: "Do not fear", text: "As thousands crowd in, Jesus warns his disciples about hypocrisy and tells them not to fear those who can only kill the body. God doesn't forget even sparrows sold five for two pennies, and the hairs on their heads are all counted. The Holy Spirit will teach them what to say." }
    ],
    question: "A woman calls out that the mother who bore Jesus must be blessed ([[11:27]]). Jesus doesn't exactly disagree; he shifts the blessing to those who hear God's word and keep it ([[11:28]]). Earlier, Elizabeth called Mary blessed for *believing* ([[1:45]]). Is Jesus downplaying his mother here, or including her in a larger group? In Luke, what makes someone blessed?",
    deeper: {
      questions: [
        "Jesus says that whoever isn't with him is against him ([[11:23]]). Two chapters earlier he told his disciples that whoever isn't against them is for them ([[9:50]]). Can both be true? What's different about the two situations?",
        "God remembers sparrows sold five for two pennies ([[12:6]]). Matthew's version has two for a penny, so in Luke the fifth sparrow seems to be thrown in for free. Why might Jesus use the cheapest thing in the market to talk about how much people are worth?"
      ],
      note: {
        title: "Who were the Pharisees?",
        parts: [
          { kind: "history", text: "The Pharisees were a popular lay movement within Judaism. They were known for careful interpretation of the law and for bringing purity and tithing practices into everyday life. They believed in resurrection and in an oral tradition alongside written Scripture. Josephus, who was sympathetic to them, says they had great influence among ordinary people. They were not numerous: Josephus counts about six thousand in Herod the Great's time.", sources: ["Josephus, *Jewish Antiquities* 17.2.4; 18.1.3; *Jewish War* 2.8.14.", "E. P. Sanders, *Judaism: Practice and Belief, 63 BCE–66 CE* (SCM, 1992)."] },
          { kind: "interp", text: "Luke's portrait of the Pharisees is more mixed than its reputation. They criticize Jesus, but they also invite him to dinner three times ([[7:36]], [[11:37]], [[14:1]]), and some warn him that Herod wants to kill him ([[13:31]]). Many scholars caution that Christian readers have turned “Pharisee” into a byword for hypocrisy in ways that fed contempt for Jews. The woes are prophetic criticism within a shared tradition.", sources: ["Amy-Jill Levine, *The Misunderstood Jew* (2006).", "Green, *The Gospel of Luke*, on 11:37–54."] }
        ]
      }
    },
    connections: [
      { ref: "8:19-21", text: "Jesus redefined his family in the same terms: those who hear God's word and do it." },
      { ref: "9:49-50", text: "The opposite-sounding saying about the outsider who drives out demons." },
      { ref: "13:31", text: "Some Pharisees warn Jesus that Herod wants to kill him." },
      { ref: "21:12-15", text: "Jesus again promises to give his followers words to say when they are put on trial." }
    ]
  }
  ];
  if (typeof module === 'object' && module.exports) module.exports = list;
  else { root.LS = root.LS || {}; root.LS.SESSIONS = (root.LS.SESSIONS || []).concat(list); }
})(this);
