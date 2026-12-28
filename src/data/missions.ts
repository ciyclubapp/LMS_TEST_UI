import type { Mission, OpenLabId } from './types';

const LATER = 'This mission opens when you reach it.';

export const PYTHON_MISSIONS: Mission[][] = [
  // Level 1
  [
    { name: 'Say hello', goal: 'Use print to put words on the screen.', starterCode: `print("Hello, world!")
print("I am learning Python")` },
    { name: 'Many lines', goal: 'Print more than one line to draw with letters.', starterCode: `print("  *  ")
print(" *** ")
print("*****")` },
    { name: 'Name tags', goal: 'Keep a word in a variable so you can use it again.', starterCode: `name = "Naqib"
print("Hi", name)
print("Bye", name)` },
    { name: 'Number power', goal: 'Let Python do the sums.', starterCode: `print(7 + 5)
print(9 * 9)
print(100 - 37)` },
    { name: 'Mix it up', goal: 'Put words and numbers in one sentence.', starterCode: `age = 10
print("I am", age, "years old")
print("Next year I will be", age + 1)` },
    { name: 'Ask me', goal: 'Use input to ask a question.', starterCode: `food = input("What do you like to eat? ")
print("Yum,", food, "is great!")` },
    { name: 'Word machine', goal: 'Join words and repeat them.', starterCode: `laugh = "ha"
print(laugh * 5)
print("super" + "star")` },
    { name: 'Loud and quiet', goal: 'Change words to big or small letters.', starterCode: `word = "Panda"
print(word.upper())
print(word.lower())` },
    { name: 'Age in days', goal: 'Turn an answer into a number and use it.', starterCode: `years = int(input("How old are you? "))
print("That is about", years * 365, "days!")` },
    { name: 'Secret notes', goal: 'Write comments that only people can read.', starterCode: `# Python skips this line
print("The code still works")` },
    { name: 'Bug hunt', goal: 'Read an error message and fix the code.', starterCode: `message = "I fixed it"
print(message)` },
    { name: 'Chat robot', goal: 'Build a robot that has a conversation.', starterCode: `name = input("Robot: What is your name? ")
print("Robot: Hello,", name)
mood = input("Robot: How do you feel? ")
print("Robot: I am glad you told me you feel", mood)` },
  ],
  // Level 2
  [
    { name: 'Meet the turtle', goal: 'Move the turtle forward and turn it.', starterCode: `import turtle

t = turtle.Turtle()
t.forward(100)
t.right(90)
t.forward(100)` },
    { name: 'Draw a square', goal: 'Four sides and four turns make a square.', starterCode: `import turtle

t = turtle.Turtle()
t.forward(120)
t.right(90)
t.forward(120)
t.right(90)
t.forward(120)
t.right(90)
t.forward(120)` },
    { name: 'Loop the loop', goal: 'Use for to repeat without typing it again.', starterCode: `import turtle

t = turtle.Turtle()
for side in range(4):
    t.forward(120)
    t.right(90)` },
    { name: 'Triangle time', goal: 'Find the turn that closes a triangle.', starterCode: `import turtle

t = turtle.Turtle()
for side in range(3):
    t.forward(140)
    t.left(120)` },
    { name: 'Colour the line', goal: 'Choose a pen colour and a thick line.', starterCode: `import turtle

t = turtle.Turtle()
t.pensize(8)
for c in ["red", "orange", "green", "blue"]:
    t.color(c)
    t.forward(110)
    t.right(90)` },
    { name: 'Fill it in', goal: 'Fill a shape with colour.', starterCode: `import turtle

t = turtle.Turtle()
t.color("teal")
t.begin_fill()
for side in range(6):
    t.forward(80)
    t.right(60)
t.end_fill()` },
    { name: 'Circle garden', goal: 'Draw circles that overlap like petals.', starterCode: `import turtle

t = turtle.Turtle()
t.speed(0)
t.color("deeppink")
for petal in range(8):
    t.circle(50)
    t.right(45)` },
    { name: 'Pen up, pen down', goal: 'Lift the pen to move without drawing.', starterCode: `import turtle

t = turtle.Turtle()
t.pensize(6)
for dash in range(6):
    t.forward(20)
    t.penup()
    t.forward(15)
    t.pendown()` },
    { name: 'Star maker', goal: 'Find the turn that makes a perfect star.' },
    { name: 'Spiral power', goal: 'Make each line a little longer.', starterCode: `import turtle

t = turtle.Turtle()
t.speed(0)
t.color("purple")
for size in range(60):
    t.forward(size * 3)
    t.right(89)` },
    { name: 'Rainbow road', goal: 'Pick colours from a list as you go.', starterCode: `import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(4)
colours = ["red", "orange", "gold", "green", "blue", "purple"]
for i in range(48):
    t.color(colours[i % 6])
    t.forward(i * 4)
    t.right(61)` },
    { name: 'Loops in loops', goal: 'Put one loop inside another.', starterCode: `import turtle

t = turtle.Turtle()
t.speed(0)
for square in range(12):
    for side in range(4):
        t.forward(80)
        t.right(90)
    t.right(30)` },
    { name: 'Snowflake', goal: 'Draw a branch, turn, and draw it again.', starterCode: `import turtle

t = turtle.Turtle()
t.speed(0)
t.color("deepskyblue")
t.pensize(3)
for arm in range(6):
    t.forward(110)
    t.backward(40)
    t.left(45)
    t.forward(30)
    t.backward(30)
    t.right(90)
    t.forward(30)
    t.backward(30)
    t.left(45)
    t.backward(70)
    t.right(60)` },
    { name: 'My own artwork', goal: 'Design a picture and show it to your class.', starterCode: `import turtle

t = turtle.Turtle()
# What will you draw?
` },
  ],
  // Level 3
  [
    { name: 'True or false', goal: LATER },
    { name: 'If this, then that', goal: LATER },
    { name: 'Else what?', goal: LATER },
    { name: 'More than one door', goal: LATER },
    { name: 'Password gate', goal: LATER },
    { name: 'And, or, not', goal: LATER },
    { name: 'Bigger or smaller', goal: LATER },
    { name: 'Odd one out', goal: LATER },
    { name: 'Lucky dice', goal: LATER },
    { name: 'While it runs', goal: LATER },
    { name: 'Countdown', goal: LATER },
    { name: 'Guess my number', goal: LATER },
    { name: 'Traffic light', goal: LATER },
    { name: 'Quiz master', goal: LATER },
    { name: 'Rock, paper, scissors', goal: LATER },
    { name: 'Treasure cave', goal: LATER },
  ],
  // Level 4
  [
    { name: 'Make a command', goal: LATER },
    { name: 'Give it a number', goal: LATER },
    { name: 'Give it back', goal: LATER },
    { name: 'Shape factory', goal: LATER },
    { name: 'House builder', goal: LATER },
    { name: 'My first list', goal: LATER },
    { name: 'Add and remove', goal: LATER },
    { name: 'Loop a list', goal: LATER },
    { name: 'Shopping basket', goal: LATER },
    { name: 'Pick at random', goal: LATER },
    { name: 'Sort it out', goal: LATER },
    { name: 'Word counter', goal: LATER },
    { name: 'Secret codes', goal: LATER },
    { name: 'Phone book', goal: LATER },
    { name: 'Look it up', goal: LATER },
    { name: 'Score board', goal: LATER },
    { name: 'Playlist mixer', goal: LATER },
    { name: 'Factory opening day', goal: LATER },
  ],
  // Level 5
  [
    { name: 'Game plan', goal: LATER },
    { name: 'Open a window', goal: LATER },
    { name: 'Meet the hero', goal: LATER },
    { name: 'Arrow keys', goal: LATER },
    { name: 'Edges and walls', goal: LATER },
    { name: 'Falling stars', goal: LATER },
    { name: 'Catch it', goal: LATER },
    { name: 'Keep the score', goal: LATER },
    { name: 'Three lives', goal: LATER },
    { name: 'Game over', goal: LATER },
    { name: 'Faster and faster', goal: LATER },
    { name: 'Add a rival', goal: LATER },
    { name: 'Power ups', goal: LATER },
    { name: 'Sound effects', goal: LATER },
    { name: 'Start screen', goal: LATER },
    { name: 'High scores', goal: LATER },
    { name: 'Level two', goal: LATER },
    { name: 'Test with a friend', goal: LATER },
    { name: 'Fix and polish', goal: LATER },
    { name: 'Game show day', goal: LATER },
  ],
];

export const SCRATCH_MISSIONS: Mission[][] = [
  // Level 1
  [
    { name: 'Hello, panda', goal: 'Press the green flag and make the panda speak.' },
    { name: 'Take a walk', goal: 'Move the panda across the stage.' },
    { name: 'Dance party', goal: 'Use repeat to turn small moves into a dance.' },
    { name: 'Bounce back', goal: 'Stop the panda leaving the stage.' },
    { name: 'Grow and shrink', goal: 'Change the size of the panda.' },
    { name: 'Colour show', goal: 'Change colours as the panda moves.' },
    { name: 'Jump up', goal: 'Go up, wait, and come down.' },
    { name: 'Arrow driver', goal: 'Steer the panda with the arrow keys.' },
    { name: 'Click me', goal: 'Make something happen on a click.' },
    { name: 'Music box', goal: 'Play notes in order to make a tune.' },
    { name: 'Surprise moves', goal: 'Use random numbers for a surprise.' },
    { name: 'Talent show', goal: 'Plan and perform your own panda show.' },
  ],
  // Level 2
  [
    { name: 'Pick a place', goal: LATER },
    { name: 'Two friends meet', goal: LATER },
    { name: 'Who speaks first?', goal: LATER },
    { name: 'Change the scene', goal: LATER },
    { name: 'Walk in, walk out', goal: LATER },
    { name: 'Day and night', goal: LATER },
    { name: 'Add a problem', goal: LATER },
    { name: 'Funny voices', goal: LATER },
    { name: 'Send a message', goal: LATER },
    { name: 'Slow and fast', goal: LATER },
    { name: 'The big ending', goal: LATER },
    { name: 'Title page', goal: LATER },
    { name: 'Film night', goal: LATER },
  ],
  // Level 3
  [
    { name: 'Catch the star', goal: LATER },
    { name: 'Count the points', goal: LATER },
    { name: 'Falling fruit', goal: LATER },
    { name: 'Move the basket', goal: LATER },
    { name: 'Timer starts', goal: LATER },
    { name: 'Speed it up', goal: LATER },
    { name: 'Lose a life', goal: LATER },
    { name: 'Bonus star', goal: LATER },
    { name: 'Avoid the rock', goal: LATER },
    { name: 'Win or lose', goal: LATER },
    { name: 'Play it again', goal: LATER },
    { name: 'Two players', goal: LATER },
    { name: 'Best score', goal: LATER },
    { name: 'Test the game', goal: LATER },
    { name: 'Game fair', goal: LATER },
  ],
  // Level 4
  [
    { name: 'Draw the map', goal: LATER },
    { name: 'Level one', goal: LATER },
    { name: 'Jump and fall', goal: LATER },
    { name: 'Platforms', goal: LATER },
    { name: 'Collect keys', goal: LATER },
    { name: 'Open the door', goal: LATER },
    { name: 'Level two', goal: LATER },
    { name: 'Moving clouds', goal: LATER },
    { name: 'Meet the rival', goal: LATER },
    { name: 'Clone army', goal: LATER },
    { name: 'Hidden room', goal: LATER },
    { name: 'Health bar', goal: LATER },
    { name: 'Level three', goal: LATER },
    { name: 'Boss fight', goal: LATER },
    { name: 'Credits', goal: LATER },
    { name: 'Big adventure day', goal: LATER },
  ],
];

export const MISSIONS: Record<OpenLabId, Mission[][]> = { python: PYTHON_MISSIONS, scratch: SCRATCH_MISSIONS };
