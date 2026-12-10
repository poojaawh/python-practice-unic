window.EXAM_CONFIG = {
  badgeText: "GRADE 7 JAVA",
  title: "Grade 7 — Class Design, Types & Methods",
  durationMinutes: 45,
  storageKeyPrefix: "grade7_java_test1"
};

window.QUESTIONS = [
  {
    id: 1,
    type: "mcq",
    marks: 1,
    correctAnswer: "B",
    title: "Question 1: Explicit Type Casting",
    body: `<p>Which of the following Java statements demonstrates <strong>explicit type conversion (narrowing)</strong>?</p>`,
    options: [
      "double d = 10;",
      "int x = (int) 9.8;",
      "long l = 50;",
      "float f = 5;"
    ]
  },
  {
    id: 2,
    type: "mcq",
    marks: 1,
    correctAnswer: "B",
    title: "Question 2: Integer Division",
    body: `<p>What will be printed when the following line of Java code runs?</p>
           <div class="prompt-snippet">System.out.println(10 / 4);</div>`,
    options: [
      "2.5",
      "2",
      "3",
      "0"
    ]
  },
  {
    id: 3,
    type: "code",
    marks: 2,
    fileName: "OutputPrediction.txt",
    title: "Question 3: Predict the Output",
    body: `<p>Trace the code below carefully and write the <strong>exact output</strong> in the editor on the right.</p>
           <div class="prompt-snippet">double marks = 89.75;
int roundedMarks = (int) marks;
double exactHalf = roundedMarks / 2.0;
System.out.println(roundedMarks);
System.out.println(exactHalf);</div>`,
    starterCode: `Line 1 Output: 
Line 2 Output: `
  },
  {
    id: 4,
    type: "code",
    marks: 2,
    fileName: "BugFix.java",
    title: "Question 4: Find and Fix the Errors",
    body: `<p>The code on the right contains <strong>two errors</strong> related to data types and literal syntax.</p>
           <p>Fix both errors directly in the editor so the code compiles cleanly.</p>`,
    starterCode: `public class BugFix {
    public static void main(String[] args) {
        int number = 25.5;
        char grade = "A";
        System.out.println(number + " " + grade);
    }
}`
  },
  {
    id: 5,
    type: "code",
    marks: 2,
    fileName: "MethodFix.java",
    title: "Question 5: Method Return Type",
    body: `<p>The method <span class="inline-code">addNumbers</span> is supposed to calculate and return the sum of two integers, but it currently has a compiler error.</p>
           <p>Fix the method header on the right.</p>`,
    starterCode: `public class MethodFix {
    public void addNumbers(int a, int b) {
        int sum = a + b;
        return sum;
    }
}`
  },
  {
    id: 6,
    type: "code",
    marks: 7,
    fileName: "GamePlayer.java",
    title: "Question 6: Class Design Challenge (GamePlayer)",
    body: `<p>Design a Java class named <span class="inline-code">GamePlayer</span> to track a player's stats and calculate final rank points:</p>
           <ul>
             <li><strong>Instance Variables:</strong> <span class="inline-code">playerName</span> (String), <span class="inline-code">matchesPlayed</span> (int), <span class="inline-code">totalScore</span> (int), <span class="inline-code">bonusMultiplier</span> (double).</li>
             <li><strong>Parameterized Constructor:</strong> Accepts <span class="inline-code">(String pName, int matches, int score, double bonus)</span> and assigns them to the instance variables.</li>
             <li><strong>addMatchScore(int newScore):</strong> A <span class="inline-code">void</span> method that adds <span class="inline-code">newScore</span> to <span class="inline-code">totalScore</span> and increases <span class="inline-code">matchesPlayed</span> by 1 using <span class="inline-code">+=</span> and <span class="inline-code">++</span>.</li>
             <li><strong>calculateAverage():</strong> Returns the average score per match as a <span class="inline-code">double</span> (avoid integer division!).</li>
             <li><strong>getFinalRankPoints():</strong> Multiplies <span class="inline-code">calculateAverage()</span> by <span class="inline-code">bonusMultiplier</span>, explicitly casts the result to an <span class="inline-code">int</span>, and returns it.</li>
             <li><strong>main method:</strong> Create <span class="inline-code">"Alex"</span> (4 matches, 355 score, 1.5 multiplier), call <span class="inline-code">addMatchScore(95)</span>, and print all stats.</li>
           </ul>`,
    starterCode: `public class GamePlayer {
    // 1. Declare instance variables here


    // 2. Write parameterized constructor here


    // 3. Write addMatchScore, calculateAverage, and getFinalRankPoints


    public static void main(String[] args) {
        // 4. Create object, update score, and print results
        
    }
}`
  }
];
