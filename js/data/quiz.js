/*
 * The Luke Study — final quiz (15 questions).
 * answer = index into options (0 = A). ref = the passage in Luke that supports the answer.
 * Options and explanations paraphrase the passage; they do not quote Bible text.
 */
(function (root) {
  var QUIZ = [
    {
      section: "Birth narratives",
      q: "What happens to Zechariah after he questions Gabriel's message in the Temple?",
      options: [
        "He can't speak until his son is born and named",
        "He goes blind for three days",
        "He collapses and has to be carried out of the sanctuary",
        "He is told he won't live to see his son grow up"
      ],
      answer: 0, ref: "1:18-20",
      explain: "Gabriel tells Zechariah he will be silent until the promise comes true. His speech returns when he writes on a tablet that the boy's name is John ([[1:63-64]])."
    },
    {
      section: "Birth narratives",
      q: "When Gabriel visits Mary, how far along is her relative Elizabeth's pregnancy?",
      options: ["Her third month", "Her ninth month", "Her sixth month", "She isn't pregnant yet"],
      answer: 2, ref: "1:36",
      explain: "Gabriel tells Mary that Elizabeth, who had been unable to have children, is now in her sixth month. Luke also dates Gabriel's visit to the sixth month ([[1:26]])."
    },
    {
      section: "Birth narratives",
      q: "When the twelve-year-old Jesus stays behind in Jerusalem, how long is it before his parents find him in the Temple?",
      options: ["One day", "A week", "Forty days", "Three days"],
      answer: 3, ref: "2:44-46",
      explain: "They travel a day's journey before they miss him. After three days they find him in the Temple among the teachers, listening and asking questions."
    },
    {
      section: "Ministry in Galilee",
      q: "What does John the Baptist tell the soldiers who ask him what they should do?",
      options: [
        "Leave the army and follow the Messiah",
        "Don't extort money or make false accusations, and be content with your pay",
        "Give half of everything you own to the poor",
        "Refuse to obey Roman officers"
      ],
      answer: 1, ref: "3:14",
      explain: "John's answers are practical: soldiers shouldn't use their power to shake people down. In the same passage he tells tax collectors to collect no more than they're owed ([[3:12-13]])."
    },
    {
      section: "Ministry in Galilee",
      q: "In the Nazareth synagogue, which prophet's scroll is handed to Jesus?",
      options: ["Isaiah", "Jeremiah", "Elijah", "Daniel"],
      answer: 0, ref: "4:16-21",
      explain: "He reads from Isaiah about good news for the poor and release for captives, then says the passage has been fulfilled that day."
    },
    {
      section: "Ministry in Galilee",
      q: "In the parable Jesus tells at Simon the Pharisee's dinner, how much do the two debtors owe?",
      options: ["Ten talents and one talent", "A hundred and ten silver coins", "Their houses and their fields", "Five hundred and fifty denarii"],
      answer: 3, ref: "7:41-43",
      explain: "Neither can pay, and the lender cancels both debts. Simon agrees that the one forgiven more will love more, and Jesus applies the story to the woman who anointed his feet."
    },
    {
      section: "Ministry in Galilee",
      q: "What number links Jairus's daughter and the woman who touched Jesus' cloak?",
      options: ["Three", "Seven", "Twelve", "Forty"],
      answer: 2, ref: "8:42-43",
      explain: "The girl is about twelve years old, and the woman has been bleeding for twelve years. Luke weaves the two stories together."
    },
    {
      section: "Parables",
      q: "In the parable of the Good Samaritan, who passes by the injured man before the Samaritan stops?",
      options: ["A tax collector and a Pharisee", "A priest and a Levite", "A Roman soldier and a merchant", "Two of Jesus' disciples"],
      answer: 1, ref: "10:31-32",
      explain: "Both see the man and pass by on the other side of the road. The Samaritan sees him, is moved with pity, and pays for his care ([[10:33-35]])."
    },
    {
      section: "Parables",
      q: "When the younger son comes home, what does his father do when he sees him still far off?",
      options: [
        "Runs to him, embraces him, and kisses him",
        "Waits at the door for him to apologize",
        "Sends servants to bring him in",
        "Tells the older brother to go and meet him"
      ],
      answer: 0, ref: "15:20",
      explain: "Moved with compassion, the father runs to his son. He cuts the son's rehearsed speech short and calls for a robe, a ring, sandals, and a feast ([[15:21-24]])."
    },
    {
      section: "Parables",
      q: "In the story of the rich man and Lazarus, why does Abraham refuse to send someone to warn the rich man's five brothers?",
      options: [
        "The brothers are already beyond saving",
        "Lazarus refuses to go",
        "They already have Moses and the prophets, and if they won't listen to them, even someone rising from the dead won't convince them",
        "Only angels may carry messages between the living and the dead"
      ],
      answer: 2, ref: "16:29-31",
      explain: "The warning is already in Scripture. The line also looks ahead to the end of Luke, where the risen Jesus explains himself from Moses and the prophets ([[24:27]])."
    },
    {
      section: "Journey to Jerusalem",
      q: "Ten men with leprosy are healed. How many come back to thank Jesus, and who is he?",
      options: ["All ten, led by a priest", "One, a Samaritan", "Two, a father and son", "Nine: all except a Samaritan"],
      answer: 1, ref: "17:15-18",
      explain: "All ten are made clean on the way to the priests. Only one turns back to praise God. Luke saves the detail that he is a Samaritan for last, and Jesus calls him a foreigner."
    },
    {
      section: "Journey to Jerusalem",
      q: "What does Zacchaeus say he does (or will do) with his money?",
      options: [
        "Gives everything he owns to the Temple",
        "Quits tax collecting and repays his employer",
        "Gives a tenth of his income to the poor",
        "Gives half of his possessions to the poor and repays anyone he has cheated four times over"
      ],
      answer: 3, ref: "19:8",
      explain: "Jesus responds that salvation has come to this house, because Zacchaeus too is a son of Abraham ([[19:9]]). Compare the rich ruler, who was asked to give everything and went away sad ([[18:22-23]])."
    },
    {
      section: "The trial and crucifixion",
      q: "Luke says something changed between Herod Antipas and Pontius Pilate on the day Jesus was tried. What was it?",
      options: ["They became friends", "They became enemies", "Herod took over Pilate's authority", "Pilate had Herod arrested"],
      answer: 0, ref: "23:12",
      explain: "After Pilate sent Jesus to Herod and Herod sent him back, the two became friends that day, though they had been enemies before."
    },
    {
      section: "The trial and crucifixion",
      q: "What does Jesus promise the criminal who asks to be remembered when Jesus comes into his kingdom?",
      options: [
        "That his sins are forgiven and he can go in peace",
        "That he will be remembered on the last day",
        "That he will be with Jesus in Paradise that very day",
        "That he should ask the Father, not Jesus"
      ],
      answer: 2, ref: "23:42-43",
      explain: "The second criminal admits his own guilt, defends Jesus' innocence, and asks only to be remembered. Jesus promises him Paradise that same day."
    },
    {
      section: "Resurrection",
      q: "At what moment do the two disciples at Emmaus recognize Jesus?",
      options: [
        "When he shows them the wounds in his hands",
        "When he takes bread, blesses it, breaks it, and gives it to them",
        "When he explains what Moses and the prophets said about him",
        "When he calls one of them by name"
      ],
      answer: 1, ref: "24:30-31",
      explain: "Their eyes are opened at the table, and he vanishes. Back in Jerusalem they tell how he was made known to them in the breaking of the bread ([[24:35]])."
    }
  ];
  if (typeof module === 'object' && module.exports) module.exports = QUIZ;
  else { root.LS = root.LS || {}; root.LS.QUIZ = QUIZ; }
})(this);
