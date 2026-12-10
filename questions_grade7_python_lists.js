window.EXAM_CONFIG = {
  title: "Grade 7 Python Worksheet: Lists (Application & Programming)",
  badgeText: "GRADE 7 PYTHON",
  durationMinutes: 60,
  storageKeyPrefix: "grade7_python_lists"
};

window.QUESTIONS = [
  {
    id: "py_list_1",
    type: "code",
    marks: 5,
    fileName: "attendance_tracker.py",
    title: "1. The Classroom Attendance Tracker",
    body: `
      <p>You are helping your teacher track students arriving in class. Create an empty list called <code class="inline-code">attendance</code>.</p>
      <p>Write a program that asks the user to enter the names of <strong>5 students</strong> one by one using a <code class="inline-code">for</code> loop and adds each name to the list. Finally, print the complete list in <strong>alphabetical order</strong> and display the <strong>total number of students present</strong>.</p>
    `,
    starterCode: `# Create an empty list called attendance
attendance = []

# Use a for loop to ask for 5 student names and add them to the list


# Print the sorted list and total number of students present
`
  },
  {
    id: "py_list_2",
    type: "code",
    marks: 5,
    fileName: "shopping_cart.py",
    title: "2. Shopping Cart Total & Discount",
    body: `
      <p>You are building a checkout program for a grocery store. Start with a list of item prices:</p>
      <div class="prompt-snippet">prices = [120, 45, 80, 210, 50]</div>
      <p>Write a program to calculate and print the <strong>total bill</strong>. If the total bill is <strong>greater than 400</strong>, apply a <strong>10% discount</strong> and print the final discounted price.</p>
    `,
    starterCode: `prices = [120, 45, 80, 210, 50]

# Calculate total bill and apply 10% discount if greater than 400
`
  },
  {
    id: "py_list_3",
    type: "code",
    marks: 5,
    fileName: "playlist_manager.py",
    title: "3. Playlist Manager",
    body: `
      <p>Create a list of your 4 favorite songs:</p>
      <div class="prompt-snippet">playlist = ["Song A", "Song B", "Song C", "Song D"]</div>
      <p>Write a program that performs the following updates in order and <strong>prints the list after each step</strong>:</p>
      <ul>
        <li>Add <code class="inline-code">"Song E"</code> to the end of the playlist.</li>
        <li>Insert <code class="inline-code">"Intro Track"</code> at the very beginning (<code class="inline-code">index 0</code>).</li>
        <li>Remove <code class="inline-code">"Song B"</code> from the playlist because you skipped it.</li>
      </ul>
    `,
    starterCode: `playlist = ["Song A", "Song B", "Song C", "Song D"]

# Step 1: Add "Song E" to the end and print


# Step 2: Insert "Intro Track" at index 0 and print


# Step 3: Remove "Song B" and print
`
  },
  {
    id: "py_list_4",
    type: "code",
    marks: 5,
    fileName: "weather_analyzer.py",
    title: "4. Weather Station Temperature Analyzer",
    body: `
      <p>A weather station recorded the daily high temperatures (in °C) for a week:</p>
      <div class="prompt-snippet">temps = [28, 31, 29, 34, 33, 27, 30]</div>
      <p>Write a program that finds and prints:</p>
      <ul>
        <li>The <strong>highest</strong> temperature of the week.</li>
        <li>The <strong>lowest</strong> temperature of the week.</li>
        <li>The <strong>average</strong> temperature of the week (rounded to 1 decimal place).</li>
      </ul>
    `,
    starterCode: `temps = [28, 31, 29, 34, 33, 27, 30]

# Find and print highest, lowest, and average (rounded to 1 decimal place)
`
  },
  {
    id: "py_list_5",
    type: "code",
    marks: 5,
    fileName: "high_scores.py",
    title: "5. Video Game High Score Board",
    body: `
      <p>A game stores player scores in a list:</p>
      <div class="prompt-snippet">scores = [450, 890, 320, 950, 610, 780]</div>
      <p>Write a program that asks the player for their <strong>new score</strong>, adds it to the list, sorts the scores from <strong>highest to lowest</strong>, and prints only the <strong>top 3 high scores</strong> using list slicing.</p>
    `,
    starterCode: `scores = [450, 890, 320, 950, 610, 780]

# Ask for new score, add to list, sort descending, and print top 3 using slicing
`
  },
  {
    id: "py_list_6",
    type: "code",
    marks: 5,
    fileName: "cafeteria_menu.py",
    title: "6. Cafeteria Menu Search",
    body: `
      <p>A school cafeteria has a list of items available today:</p>
      <div class="prompt-snippet">menu = ["Sandwich", "Pasta", "Salad", "Juice", "Fruit Bowl"]</div>
      <p>Write a program that asks a student what food item they want to eat. Check if the item is in the <code class="inline-code">menu</code> list. If it is available, print <code class="inline-code">"Item is available!"</code>; otherwise, print <code class="inline-code">"Sorry, sold out."</code></p>
    `,
    starterCode: `menu = ["Sandwich", "Pasta", "Salad", "Juice", "Fruit Bowl"]

# Ask student for food item and check if it is in menu
`
  },
  {
    id: "py_list_7",
    type: "code",
    marks: 5,
    fileName: "odd_even_sorter.py",
    title: "7. Odd and Even Number Sorter",
    body: `
      <p>You are given a list of random numbers:</p>
      <div class="prompt-snippet">numbers = [14, 23, 8, 19, 42, 31, 50, 7]</div>
      <p>Write a program that creates two empty lists, <code class="inline-code">even_nums</code> and <code class="inline-code">odd_nums</code>. Use a loop to go through <code class="inline-code">numbers</code> and separate them into the two lists. Print both lists at the end.</p>
    `,
    starterCode: `numbers = [14, 23, 8, 19, 42, 31, 50, 7]
even_nums = []
odd_nums = []

# Loop through numbers and separate into even_nums and odd_nums


# Print both lists
`
  },
  {
    id: "py_list_8",
    type: "code",
    marks: 5,
    fileName: "pass_fail_filter.py",
    title: "8. Student Marks Pass/Fail Filter",
    body: `
      <p>A list stores the test marks (out of 50) of 6 students:</p>
      <div class="prompt-snippet">marks = [42, 18, 35, 12, 48, 25]</div>
      <p>The passing mark is <strong>20</strong>. Write a program using a loop to count how many students <strong>passed</strong> and how many <strong>failed</strong>, then print both counts clearly.</p>
    `,
    starterCode: `marks = [42, 18, 35, 12, 48, 25]

# Count how many passed (>= 20) and failed (< 20), then print both counts
`
  },
  {
    id: "py_list_9",
    type: "code",
    marks: 5,
    fileName: "todo_completer.py",
    title: "9. To-Do List Task Completer",
    body: `
      <p>Create a list of daily tasks:</p>
      <div class="prompt-snippet">tasks = ["Homework", "Clean Room", "Practice Piano", "Read Book"]</div>
      <p>Write a program that displays the current tasks, asks the user which task they have completed (by name), removes that task from the list if it exists, and prints the remaining tasks.</p>
    `,
    starterCode: `tasks = ["Homework", "Clean Room", "Practice Piano", "Read Book"]

# Display tasks, ask which task is completed, remove if it exists, and print remaining tasks
`
  },
  {
    id: "py_list_10",
    type: "code",
    marks: 5,
    fileName: "secret_reverser.py",
    title: "10. Secret Word Reverser",
    body: `
      <p>A spy agency needs a tool to scramble word lists. Given a list of words:</p>
      <div class="prompt-snippet">words = ["code", "python", "secret", "agent"]</div>
      <p>Write a program that creates a new list containing each word spelled backwards (e.g., <code class="inline-code">"code"</code> becomes <code class="inline-code">"edoc"</code>), and prints the new scrambled list. <em>(Hint: You can reverse a string using <code class="inline-code">[::-1]</code>).</em></p>
    `,
    starterCode: `words = ["code", "python", "secret", "agent"]

# Create a new list with each word reversed and print the scrambled list
`
  }
];
