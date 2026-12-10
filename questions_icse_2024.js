window.EXAM_CONFIG = {
  title: "ICSE 2024 Computer Applications (T24 861) — Full Paper",
  badgeText: "ICSE 2024",
  durationMinutes: 120,
  storageKeyPrefix: "icse_2024_t24_861"
};

window.QUESTIONS = [
  // =========================================================================
  // SECTION A — QUESTION 1 (20 MCQs, 1 Mark Each)
  // =========================================================================
  {
    id: "q1_i",
    type: "mcq",
    marks: 1,
    title: "Question 1 (i) — Class & Object Relationship",
    body: `
      <div class="prompt-snippet" style="text-align:center; font-family:sans-serif;">
        <div style="display:inline-block; border:2px solid #111827; padding:6px 18px; font-weight:bold; font-size:16px; background:white;">Polygon</div>
        <div style="margin:6px 0; color:#4b5563;">──────┬──────┬──────</div>
        <div style="display:flex; justify-content:center; gap:28px; font-size:26px; color:#1d4ed8;">
          <span>▲</span>
          <span>▱</span>
          <span>⬟</span>
        </div>
      </div>
      <p>Consider the above picture and choose the correct statement from the following:</p>
    `,
    options: [
      "Polygon is the object and the pictures are classes",
      "Both polygon and the pictures are classes",
      "Polygon is the class and the pictures are objects",
      "Both polygon and the pictures are objects"
    ],
    correctAnswer: "C"
  },
  {
    id: "q1_ii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (ii) — Type Casting & ASCII",
    body: `<p><code class="inline-code">int x = 98; char ch = (char)x;</code> what is the value in <code class="inline-code">ch</code>?</p>`,
    options: ["b", "A", "B", "97"],
    correctAnswer: "A"
  },
  {
    id: "q1_iii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (iii) — String indexOf()",
    body: `<p>The output of the statement <code class="inline-code">"CONCENTRATION".indexOf('T')</code> is:</p>`,
    options: ["9", "7", "6", "(-1)"],
    correctAnswer: "C"
  },
  {
    id: "q1_iv",
    type: "mcq",
    marks: 1,
    title: "Question 1 (iv) — Access Specifiers",
    body: `<p>The access specifier that gives least accessibility is:</p>`,
    options: ["package", "public", "protected", "private"],
    correctAnswer: "D"
  },
  {
    id: "q1_v",
    type: "mcq",
    marks: 1,
    title: "Question 1 (v) — String compareTo()",
    body: `<p>The output of the statement <code class="inline-code">"talent".compareTo("genius")</code> is:</p>`,
    options: ["11", "-11", "0", "13"],
    correctAnswer: "D"
  },
  {
    id: "q1_vi",
    type: "mcq",
    marks: 1,
    title: "Question 1 (vi) — Escape Sequences",
    body: `<p>Which of the following is an escape sequence character in Java?</p>`,
    options: ["/n", "\\t", "/t", "//n"],
    correctAnswer: "B"
  },
  {
    id: "q1_vii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (vii) — Relational & Logical Operators",
    body: `<p><code class="inline-code">if (a&gt;b&amp;&amp;b&gt;c)</code> then largest number is:</p>`,
    options: ["b", "c", "a", "wrong expression"],
    correctAnswer: "C"
  },
  {
    id: "q1_viii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (viii) — Math.ceil()",
    body: `<p>What is the output of <code class="inline-code">Math.ceil(5.4)+Math.ceil(4.5)</code>?</p>`,
    options: ["10.0", "11.0", "12.0", "9.0"],
    correctAnswer: "B"
  },
  {
    id: "q1_ix",
    type: "mcq",
    marks: 1,
    title: "Question 1 (ix) — Character Wrapper Methods",
    body: `<p>What is the method to check whether a character is a letter or digit?</p>`,
    options: ["isDigit(char)", "isLetterOrDigit()", "isLetterOrDigit(char)", "isLETTERorDIGIT(char)"],
    correctAnswer: "C"
  },
  {
    id: "q1_x",
    type: "mcq",
    marks: 1,
    title: "Question 1 (x) — Java File Extensions",
    body: `<p>The extension of a Java source code file is:</p>`,
    options: ["exe", "obj", "jvm", "java"],
    correctAnswer: "D"
  },
  {
    id: "q1_xi",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xi) — 2D Array Memory Size",
    body: `<p>The number of bytes occupied by a character array of four rows and three columns are:</p>`,
    options: ["12", "24", "96", "48"],
    correctAnswer: "B"
  },
  {
    id: "q1_xii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xii) — switch-case Data Types",
    body: `<p>Which of the following data type cannot be used with switch case construct?</p>`,
    options: ["int", "char", "String", "double"],
    correctAnswer: "D"
  },
  {
    id: "q1_xiii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xiii) — Entry Controlled Loops",
    body: `
      <p>Which of the following are entry controlled loops?</p>
      <p>1. for &nbsp;&nbsp;&nbsp; 2. while &nbsp;&nbsp;&nbsp; 3. do..while &nbsp;&nbsp;&nbsp; 4. switch</p>
    `,
    options: ["only 1", "1 and 2", "1 and 3", "3 and 4"],
    correctAnswer: "B"
  },
  {
    id: "q1_xiv",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xiv) — Pure vs. Impure Methods",
    body: `<p>Method which reverses a given number is:</p>`,
    options: ["Impure method", "Pure method", "Constructor", "Destructor"],
    correctAnswer: "B"
  },
  {
    id: "q1_xv",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xv) — Constructor Naming",
    body: `<p>If the name of the class is “Yellow”, what can be the possible name for its constructors?</p>`,
    options: ["yellow", "YELLOW", "Yell", "Yellow"],
    correctAnswer: "D"
  },
  {
    id: "q1_xvi",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xvi) — Parameter Passing",
    body: `<p>Invoking a method by passing the objects of a class is termed as:</p>`,
    options: ["Call by reference", "Call by value", "Call by method", "Call by constructor"],
    correctAnswer: "A"
  },
  {
    id: "q1_xvii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xvii) — Object Instantiation",
    body: `<p>The correct statement to create an object named <code class="inline-code">mango</code> of class <code class="inline-code">fruit</code>:</p>`,
    options: [
      "Fruit Mango= new fruit();",
      "fruit mango = new fruit();",
      "Mango fruit=new Mango();",
      "fruit mango= new mango();"
    ],
    correctAnswer: "B"
  },
  {
    id: "q1_xviii",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xviii) — Assertion & Reason (static)",
    body: `
      <p><strong>Assertion (A):</strong> Static method can access static and instance variables.</p>
      <p><strong>Reason (R):</strong> Static variable can be accessed only by static method.</p>
    `,
    options: [
      "Assertion and Reason both are correct.",
      "Assertion is true and Reason is false.",
      "Assertion is false and Reason is true.",
      "Assertion and Reason both are false."
    ],
    correctAnswer: "D"
  },
  {
    id: "q1_xix",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xix) — Array & String Length",
    body: `
      <p>What is the output of the Java code given below?</p>
      <div class="prompt-snippet">String color [ ] = {"Blue", "Red", "Violet"};
System.out.println(color[2].length());</div>
    `,
    options: ["6", "5", "3", "2"],
    correctAnswer: "A"
  },
  {
    id: "q1_xx",
    type: "mcq",
    marks: 1,
    title: "Question 1 (xx) — Mathematical Methods",
    body: `<p>Which of the following mathematical methods returns only an integer?</p>`,
    options: ["Math.ceil(n)", "Math.sqrt(n)", "Math.floor(n)", "Math.round(n)"],
    correctAnswer: "D"
  },

  // =========================================================================
  // SECTION A — QUESTION 2 (10 Short Answer Questions, 2 Marks Each)
  // =========================================================================
  {
    id: "q2_i",
    type: "code",
    marks: 2,
    fileName: "Question2_i.txt",
    title: "Question 2 (i) — Java Mathematical Expression [2 Marks]",
    body: `
      <p>Write a Java expression for:</p>
      <div class="prompt-snippet" style="font-size:16px; text-align:center;">|a + b|
───────────
 √(a² + b²)</div>
    `,
    starterCode: "// Write the Java expression below:\n"
  },
  {
    id: "q2_ii",
    type: "code",
    marks: 2,
    fileName: "Question2_ii.txt",
    title: "Question 2 (ii) — Expression Evaluation [2 Marks]",
    body: `
      <p>Evaluate the expression when <code class="inline-code">x</code> is <code class="inline-code">4</code>:</p>
      <div class="prompt-snippet">x += x++ * ++x % 2;</div>
    `,
    starterCode: "// Show step-by-step evaluation and final value of x:\n"
  },
  {
    id: "q2_iii",
    type: "code",
    marks: 2,
    fileName: "Question2_iii.java",
    title: "Question 2 (iii) — Loop Conversion (do-while to for) [2 Marks]",
    body: `
      <p>Rewrite the following <code class="inline-code">do while</code> program segment using <code class="inline-code">for</code>:</p>
      <div class="prompt-snippet">x = 10; y = 20;
do
{
    x++;
    y++;
} while (x<=20);
System.out.println(x * y);</div>
    `,
    starterCode: "// Rewrite using a for loop:\n"
  },
  {
    id: "q2_iv",
    type: "code",
    marks: 2,
    fileName: "Question2_iv.txt",
    title: "Question 2 (iv) — Loop Output & Iterations [2 Marks]",
    body: `
      <p>Give the output of the following program segment. How many times is the loop executed?</p>
      <div class="prompt-snippet">for(x=10; x>20; x++)
    System.out.println(x);
System.out.println(x*2);</div>
    `,
    starterCode: "// Output:\n\n// Number of times loop is executed:\n"
  },
  {
    id: "q2_v",
    type: "code",
    marks: 2,
    fileName: "Question2_v.txt",
    title: "Question 2 (v) — Wrapper Parsing [2 Marks]",
    body: `
      <p>What is the value of <code class="inline-code">x</code>?</p>
      <div class="prompt-snippet">String s1 = "45.50"; String s2 = "54.50";
double d1 = Double.parseDouble(s1);
double d2 = Double.parseDouble(s2);
int x = (int)(d1+d2);</div>
    `,
    starterCode: "// Value of x:\n"
  },
  {
    id: "q2_vi",
    type: "code",
    marks: 2,
    fileName: "Question2_vi.txt",
    title: "Question 2 (vi) — 2D Array Order & Indexing [2 Marks]",
    body: `
      <p>Consider the following two-dimensional array and answer the questions given below:</p>
      <div class="prompt-snippet">int x[][] = {{4,3,2}, {7,8,2}, {8,3,10}, {1,2,9}};</div>
      <p>(a) What is the order of the array?</p>
      <p>(b) What is the value of <code class="inline-code">x[0][0] + x[2][2]</code>?</p>
    `,
    starterCode: "// (a) Order of the array:\n\n// (b) Value of x[0][0] + x[2][2]:\n"
  },
  {
    id: "q2_vii",
    type: "code",
    marks: 2,
    fileName: "Question2_vii.txt",
    title: "Question 2 (vii) — Boxing vs. Unboxing [2 Marks]",
    body: `<p>Differentiate between <strong>boxing</strong> and <strong>unboxing</strong>.</p>`,
    starterCode: "// Boxing:\n\n// Unboxing:\n"
  },
  {
    id: "q2_viii",
    type: "code",
    marks: 2,
    fileName: "Question2_viii.txt",
    title: "Question 2 (viii) — Debugging & Output [2 Marks]",
    body: `
      <p>The following code to compare two strings is compiled, and the following syntax error was displayed — <em>incompatible types – int cannot be converted to boolean</em>.</p>
      <p>Identify the statement which has the error and write the correct statement. Give the output of the program segment.</p>
      <div class="prompt-snippet">void calculate()
{
    String a = "KING", b = "KINGDOM";
    boolean x = a.compareTo(b);
    System.out.println(x);
}</div>
    `,
    starterCode: "// Statement with error:\n\n// Corrected statement:\n\n// Output:\n"
  },
  {
    id: "q2_ix",
    type: "code",
    marks: 2,
    fileName: "Question2_ix.txt",
    title: "Question 2 (ix) — Constructors & OOPs Concept [2 Marks]",
    body: `
      <p>Consider the given program and answer the questions given below:</p>
      <div class="prompt-snippet">class temp
{
    int a;
    temp()
    {
        a=10;
    }
    temp(int z)
    {
        a=z;
    }
    void print()
    {
        System.out.println(a);
    }
    void main()
    {
        temp t = new temp();
        temp x = new temp(30);
        t.print();
        x.print();
    }
}</div>
      <p>(a) What concept of OOPs is depicted in the above program with two constructors?</p>
      <p>(b) What is the output of the method <code class="inline-code">main()</code>?</p>
    `,
    starterCode: "// (a) OOPs Concept:\n\n// (b) Output of main():\n"
  },
  {
    id: "q2_x",
    type: "code",
    marks: 2,
    fileName: "Question2_x.txt",
    title: "Question 2 (x) — Java Packages [2 Marks]",
    body: `
      <p>Primitive data types are built-in data types which are a part of the wrapper classes. These wrapper classes are encapsulated in the <code class="inline-code">java.lang</code> package. Non-primitive datatypes like <code class="inline-code">Scanner</code> class are a part of the utility package for which an object needs to be created.</p>
      <p>(a) To which package do the <code class="inline-code">Character</code> and <code class="inline-code">Boolean</code> classes belong?</p>
      <p>(b) Write the statement to access the <code class="inline-code">Scanner</code> class in the program.</p>
    `,
    starterCode: "// (a) Package name:\n\n// (b) Statement to access Scanner class:\n"
  },

  // =========================================================================
  // SECTION B — PROGRAMMING QUESTIONS (Attempt Any 4, 15 Marks Each)
  // =========================================================================
  {
    id: "q3_courier",
    type: "code",
    marks: 15,
    fileName: "courier.java",
    title: "Question 3 — DTDC Courier Billing Class [15 Marks]",
    body: `
      <p><em>(Section B: Attempt any four questions out of Questions 3–8)</em></p>
      <p>DTDC, a courier company, charges for the courier based on the weight of the parcel. Define a class with the following specifications:</p>
      <ul>
        <li><strong>class name:</strong> <code class="inline-code">courier</code></li>
        <li><strong>Member variables:</strong>
          <ul>
            <li><code class="inline-code">name</code> – name of the customer</li>
            <li><code class="inline-code">weight</code> – weight of the parcel in kilograms</li>
            <li><code class="inline-code">address</code> – address of the recipient</li>
            <li><code class="inline-code">bill</code> – amount to be paid</li>
            <li><code class="inline-code">type</code> – <code class="inline-code">'D'</code> - domestic, <code class="inline-code">'I'</code> - international</li>
          </ul>
        </li>
        <li><strong>Member methods:</strong>
          <ul>
            <li><code class="inline-code">void accept()</code> – to accept the details using the methods of the <code class="inline-code">Scanner</code> class only.</li>
            <li><code class="inline-code">void calculate()</code> – to calculate the bill as per the following criteria:
              <div class="prompt-snippet">Weight in Kgs      Rate per Kg
First 5 Kgs        Rs. 800
Next 5 Kgs         Rs. 700
Above 10 Kgs       Rs. 500
* An additional amount of Rs. 1500 is charged if the type of the courier is I (International).</div>
            </li>
            <li><code class="inline-code">void print()</code> – to print the details</li>
            <li><code class="inline-code">void main()</code> – to create an object of the class and invoke the methods</li>
          </ul>
        </li>
      </ul>
    `,
    starterCode: `import java.util.Scanner;

class courier
{
    String name;
    double weight;
    String address;
    double bill;
    char type;

    void accept()
    {
        // Accept customer details using Scanner
    }

    void calculate()
    {
        // Calculate bill based on weight slabs and type ('D' or 'I')
    }

    void print()
    {
        // Print all details and final bill
    }

    void main()
    {
        courier obj = new courier();
        obj.accept();
        obj.calculate();
        obj.print();
    }
}`
  },
  {
    id: "q4_overload",
    type: "code",
    marks: 15,
    fileName: "OverloadPerform.java",
    title: "Question 4 — Method Overloading (perform) [15 Marks]",
    body: `
      <p><em>(Section B: Attempt any four questions out of Questions 3–8)</em></p>
      <p>Define a class to overload the method <code class="inline-code">perform</code> as follows:</p>
      <ul>
        <li><code class="inline-code">double perform(double r, double h)</code> — to calculate and return the value of Curved Surface Area of a cone:
          <div class="prompt-snippet">CSA = π * r * l,   where l = √(r² + h²)</div>
        </li>
        <li><code class="inline-code">void perform(int r, int c)</code> — Use a <strong>NESTED FOR LOOP</strong> to generate the following format (for <code class="inline-code">r = 4, c = 5</code>):
          <div class="prompt-snippet">1 2 3 4 5
1 2 3 4 5
1 2 3 4 5
1 2 3 4 5</div>
        </li>
        <li><code class="inline-code">void perform(int m, int n, char ch)</code> — to print the quotient of the division of <code class="inline-code">m</code> and <code class="inline-code">n</code> if <code class="inline-code">ch</code> is <code class="inline-code">'Q'</code>, else print the remainder of the division of <code class="inline-code">m</code> and <code class="inline-code">n</code> if <code class="inline-code">ch</code> is <code class="inline-code">'R'</code>.</li>
      </ul>
    `,
    starterCode: `class OverloadPerform
{
    double perform(double r, double h)
    {
        // Calculate and return CSA of cone
        return 0.0;
    }

    void perform(int r, int c)
    {
        // Print r rows and c columns using nested for loop
    }

    void perform(int m, int n, char ch)
    {
        // Print quotient if ch == 'Q', remainder if ch == 'R'
    }
}`
  },
  {
    id: "q5_evenpal",
    type: "code",
    marks: 15,
    fileName: "EvenPal.java",
    title: "Question 5 — EvenPal Number Checker [15 Marks]",
    body: `
      <p><em>(Section B: Attempt any four questions out of Questions 3–8)</em></p>
      <p>Define a class to accept a number from the user and check if it is an <strong>EvenPal</strong> number or not.</p>
      <p>(A number is said to be an <strong>EvenPal</strong> number when the number is a <strong>palindrome number</strong> — equal to its reverse — AND the <strong>sum of its digits is an even number</strong>.)</p>
      <div class="prompt-snippet">Example: 121
121 is a palindrome number (reverse is 121)
Sum of the digits = 1 + 2 + 1 = 4 (which is an even number)
Output: 121 is an EvenPal number.</div>
    `,
    starterCode: `import java.util.Scanner;

class EvenPal
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        // Accept number and check if it is an EvenPal number
    }
}`
  },
  {
    id: "q6_diagonal",
    type: "code",
    marks: 15,
    fileName: "DiagonalArray.java",
    title: "Question 6 — 4x4 DIAGONAL Array Check [15 Marks]",
    body: `
      <p><em>(Section B: Attempt any four questions out of Questions 3–8)</em></p>
      <p>Define a class to accept values into an integer array of order <strong>4 &times; 4</strong> and check whether it is a <strong>DIAGONAL array</strong> or not. An array is DIAGONAL if the sum of the left diagonal elements equals the sum of the right diagonal elements. Print the appropriate message.</p>
      <div class="prompt-snippet">Example:
3  4  2  5      Sum of left diagonal  = 3 + 5 + 2 + 1 = 11
2  5  2  3      Sum of right diagonal = 5 + 2 + 3 + 1 = 11
5  3  2  7
1  3  7  1      Output: It is a DIAGONAL array.</div>
    `,
    starterCode: `import java.util.Scanner;

class DiagonalArray
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        int arr[][] = new int[4][4];
        // Accept 4x4 elements, compute left & right diagonal sums, and check equality
    }
}`
  },
  {
    id: "q7_pincode",
    type: "code",
    marks: 15,
    fileName: "pincode.java",
    title: "Question 7 — Selection Sort on Pin Codes [15 Marks]",
    body: `
      <p><em>(Section B: Attempt any four questions out of Questions 3–8)</em></p>
      <p>Define a class <code class="inline-code">pin code</code> and store the given pin codes in a single-dimensional array. Sort these pin codes in <strong>ascending order</strong> using the <strong>Selection Sort technique only</strong>. Display the sorted array.</p>
      <div class="prompt-snippet">110061, 110001, 110029, 110023, 110055, 110006, 110019, 110033</div>
    `,
    starterCode: `class pincode
{
    public static void main(String[] args)
    {
        int codes[] = {110061, 110001, 110029, 110023, 110055, 110006, 110019, 110033};
        // Sort in ascending order using Selection Sort and display
    }
}`
  },
  {
    id: "q8_gmail",
    type: "code",
    marks: 15,
    fileName: "GmailValidator.java",
    title: "Question 8 — Gmail ID Validity Checker [15 Marks]",
    body: `
      <p><em>(Section B: Attempt any four questions out of Questions 3–8)</em></p>
      <p>Define a class to accept the gmail id and check for its validity.</p>
      <p>A gmail id is valid only if it has:</p>
      <ul>
        <li><code class="inline-code">@</code></li>
        <li><code class="inline-code">.</code> (dot)</li>
        <li><code class="inline-code">gmail</code></li>
        <li><code class="inline-code">com</code></li>
      </ul>
      <div class="prompt-snippet">Example: icse2024@gmail.com is a valid gmail id.</div>
    `,
    starterCode: `import java.util.Scanner;

class GmailValidator
{
    public static void main(String[] args)
    {
        Scanner sc = new Scanner(System.in);
        // Accept email ID and check for '@', '.', "gmail", and "com"
    }
}`
  }
];
