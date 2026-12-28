/** Programs a student can start from in the code studio. */
export const EXAMPLES: Record<string, string> = {
  'Blank page': `# Write your own program here
print("Hello!")
`,
  'Flower': `import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(2)
for petal in range(36):
    t.color(["hotpink", "gold", "tomato"][petal % 3])
    t.circle(60)
    t.right(10)
`,
  'Rainbow spiral': `import turtle

t = turtle.Turtle()
t.speed(0)
t.pensize(4)
colours = ["red", "orange", "gold", "green", "blue", "purple"]
for i in range(48):
    t.color(colours[i % 6])
    t.forward(i * 4)
    t.right(61)
`,
  'Guess my number': `import random

secret = random.randint(1, 10)
guess = 0
while guess != secret:
    guess = int(input("Guess a number from 1 to 10: "))
    if guess < secret:
        print("Too small")
    elif guess > secret:
        print("Too big")
print("You got it!")
`,
  'Times table': `number = 7
for i in range(1, 11):
    print(number, "x", i, "=", number * i)
`,
};
