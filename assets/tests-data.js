// MCQ tests shown on /tests.html.
//
// HOW TO ADD A TEST
// Copy one test object below, give it a NEW id, change the details and the
// questions, and put it next to its chapter (the list is in syllabus order, Maths
// first, then Science). Never reuse an id:
// a student's saved attempt is stored under it.
//
// Test fields:
//   id          unique, lowercase-with-dashes, e.g. 'maths-real-numbers-1'
//   title       shown on the card, e.g. 'Real Numbers · Test 1'
//   subject     one of TEST_SUBJECTS
//   classLevel  e.g. 'Class 10'
//   chapter     chapter name, e.g. 'Real Numbers' (or 'Full syllabus')
//   minutes     time limit; 0 means no timer
//   added       'YYYY-MM-DD'; tests added in the last 30 days get a NEW badge
//   description optional, one short sentence
//   questions   list of questions (1 mark each, no negative marking)
//
// Question fields:
//   q           the question
//   options     exactly 4 choices, in the order A, B, C, D
//   answer      the correct letter: 'A', 'B', 'C' or 'D'
//   explanation optional, shown after the test with the correct answer

export const TEST_SUBJECTS = ['Maths', 'Science', 'Social Science', 'English', 'Hindi', 'Other'];
export const LETTERS = ['A', 'B', 'C', 'D'];

export const tests = [
  // ---- Maths, in syllabus order ----
  {
    id: 'maths-real-numbers-1',
    title: 'Real Numbers · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Real Numbers',
    minutes: 5,
    added: '2026-12-11',
    description: 'HCF, LCM, prime factorisation and irrational numbers. A quick sample test.',
    questions: [
      { q: 'What is the HCF of 26 and 91?', options: ['7', '13', '26', '91'], answer: 'B', explanation: '26 = 2 × 13 and 91 = 7 × 13. The only common prime factor is 13.' },
      { q: 'What is the LCM of 6, 72 and 120?', options: ['120', '240', '360', '720'], answer: 'C', explanation: '6 = 2 × 3, 72 = 2³ × 3², 120 = 2³ × 3 × 5. LCM = 2³ × 3² × 5 = 360.' },
      { q: 'The HCF of two numbers is 9 and their product is 1620. What is their LCM?', options: ['90', '162', '180', '1620'], answer: 'C', explanation: 'HCF × LCM = product of the numbers, so LCM = 1620 ÷ 9 = 180.' },
      { q: 'Which of these numbers is irrational?', options: ['√9', '0.25', '22/7', '√5'], answer: 'D', explanation: '√9 = 3, 0.25 = 1/4 and 22/7 are rational. 5 is not a perfect square, so √5 is irrational.' },
      { q: 'What is the prime factorisation of 156?', options: ['2 × 3 × 13', '2² × 3 × 13', '2² × 3² × 13', '2³ × 13'], answer: 'B', explanation: '156 = 2 × 78 = 2 × 2 × 39 = 2² × 3 × 13.' },
    ],
  },
  {
    id: 'maths-real-numbers-2',
    title: 'Real Numbers · Test 2',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Real Numbers',
    minutes: 15,
    added: '2026-12-29',
    description: 'HCF, LCM, prime factors and irrational numbers.',
    questions: [
      { q: 'The HCF of 306 and 657 is 9. What is their LCM?', options: ['22328', '21338', '22338', '23338'], answer: 'C', explanation: 'LCM = (306 × 657) ÷ HCF = 201042 ÷ 9 = 22338.' },
      { q: 'What is the largest number that divides 70 and 125 leaving remainders 5 and 8 respectively?', options: ['5', '13', '65', '9'], answer: 'B', explanation: 'The number must divide 70 − 5 = 65 and 125 − 8 = 117. 65 = 5 × 13 and 117 = 3² × 13, so the HCF is 13.' },
      { q: 'If p = a²b³ and q = a³b, where a and b are prime numbers, what is HCF(p, q)?', options: ['a²b', 'ab', 'a³b³', 'a²b³'], answer: 'A', explanation: 'Take the smallest power of each common prime: a² and b. So HCF = a²b.' },
      { q: 'For every natural number n, 6ⁿ ends with which digit?', options: ['2', '4', '0', '6'], answer: 'D', explanation: '6¹ = 6, 6² = 36, 6³ = 216 and so on. 6 × 6 = 36 always gives 6 again in the units place.' },
      { q: 'What is the exponent of 2 in the prime factorisation of 144?', options: ['2', '6', '3', '4'], answer: 'D', explanation: '144 = 16 × 9 = 2⁴ × 3², so the exponent of 2 is 4.' },
      { q: 'Three bells ring at intervals of 9, 12 and 15 minutes. They ring together at 8:00 am. When will they next ring together?', options: ['11:00 am', '12:00 noon', '10:00 am', '10:30 am'], answer: 'A', explanation: 'LCM of 9, 12 and 15 = 2² × 3² × 5 = 180 minutes = 3 hours. So they ring together at 11:00 am.' },
      { q: 'The product of a non-zero rational number and an irrational number is:', options: ['always irrational', 'always an integer', 'always rational', 'sometimes rational and sometimes irrational'], answer: 'A', explanation: 'If the product were rational, dividing it by the non-zero rational number would make the irrational number rational, which is impossible.' },
      { q: 'The number 7 × 11 × 13 + 13 is:', options: ['a prime number', 'an odd number', 'a composite number', 'a multiple of 11'], answer: 'C', explanation: '7 × 11 × 13 + 13 = 13 × (77 + 1) = 13 × 78 = 1014. It has factors other than 1 and itself, so it is composite.' },
      { q: 'The LCM of two co-prime numbers is always equal to:', options: ['1', 'their sum', 'their product', 'their difference'], answer: 'C', explanation: 'Co-prime numbers have HCF 1. Since HCF × LCM = product, the LCM equals the product.' },
      { q: 'What is the smallest number, greater than 7, that leaves remainder 7 when divided by 12, 16 and 24?', options: ['103', '55', '48', '41'], answer: 'B', explanation: 'LCM of 12, 16 and 24 is 48. The required number is 48 + 7 = 55.' },
    ],
  },
  {
    id: 'maths-polynomials-1',
    title: 'Polynomials · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Polynomials',
    minutes: 15,
    added: '2026-12-29',
    description: 'Zeroes, graphs, and the link between zeroes and coefficients.',
    questions: [
      { q: 'What are the zeroes of x² − 2x − 8?', options: ['−4 and 2', '8 and −1', '4 and −2', '4 and 2'], answer: 'C', explanation: 'x² − 2x − 8 = (x − 4)(x + 2), so the zeroes are 4 and −2.' },
      { q: 'Which quadratic polynomial has sum of zeroes −3 and product of zeroes 2?', options: ['x² − 3x − 2', 'x² − 3x + 2', 'x² + 3x + 2', 'x² + 3x − 2'], answer: 'C', explanation: 'The polynomial is x² − (sum)x + product = x² + 3x + 2.' },
      { q: 'If 2 is a zero of x² − 5x + k, what is the value of k?', options: ['14', '4', '6', '−6'], answer: 'C', explanation: 'Put x = 2: 4 − 10 + k = 0, so k = 6.' },
      { q: 'The graph of y = p(x) cuts the x-axis at exactly 3 points. How many real zeroes does p(x) have?', options: ['3', '0', '2', '1'], answer: 'A', explanation: 'Each point where the graph meets the x-axis gives one real zero, so there are 3.' },
      { q: 'If α and β are the zeroes of x² − 6x + 4, what is 1/α + 1/β?', options: ['2/3', '3/2', '6', '−3/2'], answer: 'B', explanation: '1/α + 1/β = (α + β)/αβ = 6/4 = 3/2.' },
      { q: 'If α and β are the zeroes of x² − 5x + 6, what is α² + β²?', options: ['13', '25', '19', '37'], answer: 'A', explanation: 'α² + β² = (α + β)² − 2αβ = 25 − 12 = 13.' },
      { q: 'If the zeroes of 5x² + 13x + k are reciprocals of each other, what is k?', options: ['1/5', '13', '−5', '5'], answer: 'D', explanation: 'The product of reciprocals is 1, so k/5 = 1 and k = 5.' },
      { q: 'The graph of y = ax² + bx + c (a ≠ 0) is a parabola that opens downwards when:', options: ['b < 0', 'a < 0', 'c < 0', 'a > 0'], answer: 'B', explanation: 'The sign of a decides the direction. It opens upwards for a > 0 and downwards for a < 0.' },
      { q: 'What are the zeroes of x² − 3?', options: ['3 and −3', '√3 and −√3', '√3 and 0', '3 and 0'], answer: 'B', explanation: 'x² = 3 gives x = √3 or x = −√3.' },
      { q: 'How many quadratic polynomials have −2 and 5 as their zeroes?', options: ['Exactly 3', 'Exactly 2', 'Exactly 1', 'Infinitely many'], answer: 'D', explanation: 'k(x + 2)(x − 5) has these zeroes for every non-zero real number k, so there are infinitely many.' },
    ],
  },
  {
    id: 'maths-linear-equations-1',
    title: 'Pair of Linear Equations in Two Variables · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Pair of Linear Equations in Two Variables',
    minutes: 15,
    added: '2026-12-29',
    description: 'Solving pairs of equations, number of solutions and word problems.',
    questions: [
      { q: 'Solve: x + y = 14 and x − y = 4.', options: ['x = 10, y = 4', 'x = 9, y = 5', 'x = 8, y = 6', 'x = 5, y = 9'], answer: 'B', explanation: 'Adding the equations gives 2x = 18, so x = 9. Then y = 14 − 9 = 5.' },
      { q: 'The lines 3x + 2y = 5 and 2x − 3y = 7 are:', options: ['coincident', 'parallel', 'intersecting at exactly one point', 'both passing through the origin'], answer: 'C', explanation: 'a₁/a₂ = 3/2 and b₁/b₂ = −2/3 are not equal, so the lines meet at exactly one point.' },
      { q: 'For what value of k do 2x + 3y = 7 and 4x + ky = 14 have infinitely many solutions?', options: ['6', '3', '12', '−6'], answer: 'A', explanation: 'We need 2/4 = 3/k = 7/14. So 3/k = 1/2 and k = 6.' },
      { q: 'For what value of k does the pair x + 2y = 3 and 5x + ky = 7 have no solution?', options: ['5', '10', '2', '14'], answer: 'B', explanation: 'We need 1/5 = 2/k, so k = 10. Also 3/7 ≠ 1/5, so the lines are parallel.' },
      { q: 'If a pair of linear equations has infinitely many solutions, its graph is a pair of:', options: ['parallel lines', 'perpendicular lines', 'lines meeting at one point', 'coincident lines'], answer: 'D', explanation: 'Every point of one line lies on the other, so the two lines coincide.' },
      { q: 'The sum of the digits of a two-digit number is 9. Adding 27 to the number reverses its digits. What is the number?', options: ['27', '45', '63', '36'], answer: 'D', explanation: 'Let the number be 10t + u. Then t + u = 9 and u − t = 27/9 = 3, so t = 3 and u = 6. Check: 36 + 27 = 63.' },
      { q: '2 pens and 3 notebooks cost ₹90, while 4 pens and 1 notebook cost ₹80. What is the cost of one notebook?', options: ['₹30', '₹25', '₹20', '₹15'], answer: 'C', explanation: '2p + 3n = 90 and 4p + n = 80. Doubling the first: 4p + 6n = 180. Subtracting: 5n = 100, so n = ₹20.' },
      { q: 'A father is 3 times as old as his son. After 12 years he will be twice as old as his son. What is the father’s present age?', options: ['36 years', '48 years', '42 years', '30 years'], answer: 'A', explanation: 'Let the son be s years. 3s + 12 = 2(s + 12) gives s = 12, so the father is 36 years old.' },
      { q: 'At which point does the line 2x + 3y = 12 meet the y-axis?', options: ['(0, 4)', '(6, 0)', '(4, 0)', '(0, 6)'], answer: 'A', explanation: 'On the y-axis x = 0, so 3y = 12 and y = 4. The point is (0, 4).' },
      { q: 'Two supplementary angles differ by 40°. What is the smaller angle?', options: ['110°', '50°', '80°', '70°'], answer: 'D', explanation: 'x + y = 180° and x − y = 40° give x = 110° and y = 70°. The smaller angle is 70°.' },
    ],
  },
  {
    id: 'maths-quadratic-equations-1',
    title: 'Quadratic Equations · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Quadratic Equations',
    minutes: 15,
    added: '2026-12-29',
    description: 'Factorisation, quadratic formula, nature of roots and word problems.',
    questions: [
      { q: 'Which of these is a quadratic equation?', options: ['x³ − 4x = 2', '(x − 2)² = x² + 5', 'x(x + 3) = x² − 1', '(x + 1)² = 2(x − 3)'], answer: 'D', explanation: '(x + 1)² = 2(x − 3) becomes x² + 7 = 0, which has degree 2. In two of the others the x² terms cancel, and x³ − 4x = 2 has degree 3.' },
      { q: 'What are the roots of x² − 3x − 10 = 0?', options: ['5 and −2', '5 and 2', '10 and −1', '−5 and 2'], answer: 'A', explanation: 'x² − 3x − 10 = (x − 5)(x + 2), so x = 5 or x = −2.' },
      { q: 'What is the discriminant of 2x² − 4x + 3 = 0?', options: ['−20', '8', '−8', '40'], answer: 'C', explanation: 'D = b² − 4ac = (−4)² − 4 × 2 × 3 = 16 − 24 = −8.' },
      { q: 'The roots of 2x² − 6x + 3 = 0 are:', options: ['real and distinct', 'not real', 'both zero', 'real and equal'], answer: 'A', explanation: 'D = (−6)² − 4 × 2 × 3 = 36 − 24 = 12. Since D > 0, the roots are real and distinct.' },
      { q: 'For what values of k does 2x² + kx + 8 = 0 have equal roots?', options: ['4 or −4', '8 or −8', '64 or −64', '16 or −16'], answer: 'B', explanation: 'Equal roots need D = 0: k² − 4 × 2 × 8 = 0, so k² = 64 and k = ±8.' },
      { q: 'The product of two consecutive positive integers is 182. What is the smaller integer?', options: ['14', '12', '11', '13'], answer: 'D', explanation: 'x(x + 1) = 182 gives x² + x − 182 = (x + 14)(x − 13) = 0. The positive value is x = 13.' },
      { q: 'The length of a rectangle is 7 m more than its breadth and its area is 60 m². What is the breadth?', options: ['5 m', '4 m', '6 m', '12 m'], answer: 'A', explanation: 'x(x + 7) = 60 gives (x + 12)(x − 5) = 0. Breadth must be positive, so x = 5 m.' },
      { q: 'If x = 2 is a root of x² + px − 6 = 0, what is p?', options: ['−1', '1', '5', '−5'], answer: 'B', explanation: 'Put x = 2: 4 + 2p − 6 = 0, so 2p = 2 and p = 1.' },
      { q: 'What are the roots of 2x² − 7x + 3 = 0?', options: ['−3 and −1/2', '1 and 3/2', '3 and 1/2', '3 and −1/2'], answer: 'C', explanation: '2x² − 7x + 3 = (2x − 1)(x − 3), so x = 1/2 or x = 3.' },
      { q: 'The sum of a number and its reciprocal is 10/3. The number is:', options: ['10 or 1/10', '2 or 1/2', '3 or −1/3', '3 or 1/3'], answer: 'D', explanation: 'x + 1/x = 10/3 gives 3x² − 10x + 3 = (3x − 1)(x − 3) = 0, so x = 3 or 1/3.' },
    ],
  },
  {
    id: 'maths-arithmetic-progressions-1',
    title: 'Arithmetic Progressions · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Arithmetic Progressions',
    minutes: 15,
    added: '2026-12-29',
    description: 'Common difference, nth term, sum of n terms and daily-life problems.',
    questions: [
      { q: 'What is the common difference of the AP 3, 1, −1, −3, …?', options: ['−2', '3', '−1', '2'], answer: 'A', explanation: 'd = second term − first term = 1 − 3 = −2.' },
      { q: 'What is the 11th term of the AP −5, −2, 1, …?', options: ['30', '28', '22', '25'], answer: 'D', explanation: 'a = −5 and d = 3. a₁₁ = −5 + 10 × 3 = 25.' },
      { q: 'Which term of the AP 21, 18, 15, … is 0?', options: ['7th', '8th', '9th', '6th'], answer: 'B', explanation: '21 + (n − 1)(−3) = 0 gives n − 1 = 7, so n = 8.' },
      { q: 'What is the sum of the first 15 terms of the AP 4, 7, 10, …?', options: ['750', '390', '360', '375'], answer: 'D', explanation: 'S₁₅ = (15/2)[2 × 4 + 14 × 3] = (15/2) × 50 = 375.' },
      { q: 'How many two-digit numbers are divisible by 3?', options: ['33', '29', '30', '31'], answer: 'C', explanation: 'They are 12, 15, …, 99. 99 = 12 + (n − 1) × 3 gives n = 30.' },
      { q: 'The nth term of an AP is 3 + 4n. What is its common difference?', options: ['3', '12', '4', '7'], answer: 'C', explanation: 'a₁ = 7 and a₂ = 11, so d = 4. For aₙ = 3 + 4n, d is the coefficient of n.' },
      { q: 'If k, 2k − 1 and 2k + 1 are three consecutive terms of an AP, what is k?', options: ['5', '4', '2', '3'], answer: 'D', explanation: '2(2k − 1) = k + (2k + 1) gives 4k − 2 = 3k + 1, so k = 3. The terms are 3, 5, 7.' },
      { q: 'The sum of the first n terms of an AP is 3n² + 5n. What is its second term?', options: ['14', '8', '22', '11'], answer: 'A', explanation: 'S₁ = 8 and S₂ = 12 + 10 = 22. Second term = S₂ − S₁ = 14.' },
      { q: 'The 3rd term of an AP is 12 and the 10th term is 26. What is the first term?', options: ['2', '8', '6', '10'], answer: 'B', explanation: '7d = 26 − 12 = 14, so d = 2. Then a = 12 − 2 × 2 = 8.' },
      { q: 'Riya saves ₹100 in the first month and ₹50 more each month than the month before. How much does she save in 12 months in total?', options: ['₹4500', '₹650', '₹4800', '₹3900'], answer: 'A', explanation: 'a = 100, d = 50, n = 12. S₁₂ = 6[200 + 11 × 50] = 6 × 750 = ₹4500.' },
    ],
  },
  {
    id: 'maths-triangles-1',
    title: 'Triangles · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Triangles',
    minutes: 15,
    added: '2026-12-29',
    description: 'Basic proportionality theorem and similarity of triangles.',
    questions: [
      { q: 'In △ABC, DE ∥ BC with D on AB and E on AC. If AD = 3 cm, DB = 4 cm and AE = 6 cm, what is EC?', options: ['8 cm', '7 cm', '4.5 cm', '9 cm'], answer: 'A', explanation: 'AD/DB = AE/EC gives 3/4 = 6/EC, so EC = 8 cm.' },
      { q: '△ABC ∼ △DEF. If AB = 4 cm, DE = 6 cm and BC = 5 cm, what is EF?', options: ['7 cm', '10/3 cm', '8 cm', '7.5 cm'], answer: 'D', explanation: 'AB/DE = BC/EF gives 4/6 = 5/EF, so EF = 7.5 cm.' },
      { q: 'Which triangles are always similar to each other?', options: ['All right triangles', 'All equilateral triangles', 'All scalene triangles', 'All isosceles triangles'], answer: 'B', explanation: 'Every equilateral triangle has angles 60°, 60°, 60°, so any two are similar by the AA criterion.' },
      { q: 'A 5 m vertical pole casts a 3 m shadow. At the same time a building casts a 24 m shadow. How tall is the building?', options: ['45 m', '36 m', '14.4 m', '40 m'], answer: 'D', explanation: 'The triangles are similar, so height/24 = 5/3. Height = 40 m.' },
      { q: '△ABC ∼ △PQR, ∠A = 50° and ∠B = 70°. What is ∠R?', options: ['50°', '120°', '70°', '60°'], answer: 'D', explanation: '∠C = 180° − 50° − 70° = 60°, and ∠R corresponds to ∠C.' },
      { q: 'Which of these is NOT a criterion for similarity of triangles?', options: ['SAS', 'SSA', 'SSS', 'AA'], answer: 'B', explanation: 'AA, SAS and SSS are similarity criteria. Two sides in proportion with a non-included equal angle (SSA) does not guarantee similarity.' },
      { q: 'In △ABC, DE ∥ BC with D on AB and E on AC. If AD = 2 cm and AB = 5 cm, what is DE : BC?', options: ['2 : 5', '5 : 2', '3 : 5', '2 : 3'], answer: 'A', explanation: '△ADE ∼ △ABC, so DE/BC = AD/AB = 2/5.' },
      { q: 'The perimeters of two similar triangles are 30 cm and 20 cm. A side of the first is 12 cm. What is the corresponding side of the second?', options: ['6 cm', '10 cm', '8 cm', '18 cm'], answer: 'C', explanation: 'Corresponding sides are in the ratio of the perimeters: 12/x = 30/20, so x = 8 cm.' },
      { q: 'In △ABC, D lies on AB and E lies on AC such that AD/DB = AE/EC. Then:', options: ['DE ∥ BC', 'DE = BC', 'DE ⊥ AB', 'DE ⊥ BC'], answer: 'A', explanation: 'This is the converse of the basic proportionality theorem: a line dividing two sides in the same ratio is parallel to the third side.' },
      { q: 'In trapezium ABCD, AB ∥ CD and the diagonals meet at O. If OA = 3 cm, OC = 5 cm and OB = 4.5 cm, what is OD?', options: ['7 cm', '6.5 cm', '7.5 cm', '2.7 cm'], answer: 'C', explanation: '△AOB ∼ △COD, so OA/OC = OB/OD. 3/5 = 4.5/OD gives OD = 7.5 cm.' },
    ],
  },
  {
    id: 'maths-coordinate-geometry-1',
    title: 'Coordinate Geometry · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Coordinate Geometry',
    minutes: 15,
    added: '2026-12-29',
    description: 'Distance formula and section formula.',
    questions: [
      { q: 'What is the distance of the point (−6, 8) from the origin?', options: ['8 units', '2 units', '10 units', '14 units'], answer: 'C', explanation: 'Distance = √(36 + 64) = √100 = 10 units.' },
      { q: 'What is the distance between (2, 3) and (4, 1)?', options: ['4 units', '2√2 units', '√10 units', '2 units'], answer: 'B', explanation: 'Distance = √[(4 − 2)² + (1 − 3)²] = √8 = 2√2 units.' },
      { q: 'Which point divides the segment joining (2, −1) and (7, 9) internally in the ratio 2 : 3?', options: ['(5, 5)', '(3, 4)', '(4, 3)', '(9/2, 4)'], answer: 'C', explanation: 'x = (2 × 7 + 3 × 2)/5 = 4 and y = (2 × 9 + 3 × (−1))/5 = 3.' },
      { q: 'The centre of a circle is (3, 2) and one end of a diameter is (1, 5). What is the other end?', options: ['(5, −1)', '(2, 7/2)', '(4, 7)', '(−1, 8)'], answer: 'A', explanation: 'The centre is the midpoint: (1 + x)/2 = 3 gives x = 5, and (5 + y)/2 = 2 gives y = −1.' },
      { q: 'In what ratio does the x-axis divide the segment joining (2, −3) and (5, 6)?', options: ['2 : 1', '2 : 5', '1 : 3', '1 : 2'], answer: 'D', explanation: 'For ratio k : 1, y = (6k − 3)/(k + 1) = 0, so k = 1/2. The ratio is 1 : 2.' },
      { q: 'Which point on the x-axis is equidistant from (1, 3) and (5, 1)?', options: ['(0, 2)', '(2, 0)', '(3, 0)', '(4, 0)'], answer: 'B', explanation: '(x − 1)² + 9 = (x − 5)² + 1 gives 8x = 16, so x = 2. Each distance is √10.' },
      { q: 'The distance between (4, p) and (1, 0) is 5 units. The value of p is:', options: ['5 or −5', '3 or −3', '4 only', '4 or −4'], answer: 'D', explanation: '9 + p² = 25 gives p² = 16, so p = ±4.' },
      { q: 'What is the perimeter of the triangle with vertices (0, 0), (4, 0) and (0, 3)?', options: ['7 units', '14 units', '5 units', '12 units'], answer: 'D', explanation: 'The sides are 4, 3 and √(16 + 9) = 5. Perimeter = 12 units.' },
      { q: 'A(1, 1), B(4, 2) and C(6, 5) are three vertices of parallelogram ABCD, in order. What is D?', options: ['(3, 4)', '(−1, −2)', '(3, 3)', '(9, 6)'], answer: 'A', explanation: 'Diagonals bisect each other, so A + C = B + D. D = (1 + 6 − 4, 1 + 5 − 2) = (3, 4).' },
      { q: 'A circle has its centre at the origin and passes through (3, 4). Which point also lies on it?', options: ['(5, 0)', '(4, 4)', '(0, 4)', '(2, 5)'], answer: 'A', explanation: 'The radius is √(9 + 16) = 5. Only (5, 0) is at distance 5 from the origin.' },
    ],
  },
  {
    id: 'maths-introduction-to-trigonometry-1',
    title: 'Introduction to Trigonometry · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Introduction to Trigonometry',
    minutes: 15,
    added: '2026-12-29',
    description: 'Trigonometric ratios, standard angles and identities.',
    questions: [
      { q: 'If cos A = 5/13 and A is acute, what is tan A?', options: ['13/12', '5/12', '12/5', '12/13'], answer: 'C', explanation: 'Take adjacent = 5 and hypotenuse = 13. Opposite = √(169 − 25) = 12, so tan A = 12/5.' },
      { q: 'What is the value of sin 60° cos 30° + sin 30° cos 60°?', options: ['1/2', '1', '3/4', '√3/2'], answer: 'B', explanation: '(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1.' },
      { q: 'What is the value of 5 cosec²θ − 5 cot²θ?', options: ['0', '25', '1', '5'], answer: 'D', explanation: 'cosec²θ − cot²θ = 1, so the value is 5 × 1 = 5.' },
      { q: '(1 − cos²θ) sec²θ is equal to:', options: ['cot²θ', 'sin²θ', 'cos²θ', 'tan²θ'], answer: 'D', explanation: '1 − cos²θ = sin²θ, and sin²θ × 1/cos²θ = tan²θ.' },
      { q: 'If sin θ = cos θ and θ is acute, what is θ?', options: ['60°', '15°', '45°', '30°'], answer: 'C', explanation: 'Dividing by cos θ gives tan θ = 1, so θ = 45°.' },
      { q: 'What is the value of sec 60° + cosec 30°?', options: ['2', '1', '4/√3', '4'], answer: 'D', explanation: 'sec 60° = 2 and cosec 30° = 2, so the sum is 4.' },
      { q: 'If tan 3x = √3 and 3x is acute, what is x?', options: ['20°', '10°', '15°', '30°'], answer: 'A', explanation: 'tan 60° = √3, so 3x = 60° and x = 20°.' },
      { q: 'Which of these cannot be the value of sin θ?', options: ['0.6', '5/4', '3/4', '1'], answer: 'B', explanation: 'The hypotenuse is the longest side, so sin θ can never be more than 1. 5/4 is greater than 1.' },
      { q: '(sin θ + cos θ)² + (sin θ − cos θ)² is equal to:', options: ['2', '1', '0', '4 sin θ cos θ'], answer: 'A', explanation: 'The 2 sin θ cos θ terms cancel, leaving 2(sin²θ + cos²θ) = 2.' },
      { q: 'In △ABC, right-angled at B, AB = 24 cm and BC = 7 cm. What is sin A?', options: ['7/24', '24/7', '7/25', '24/25'], answer: 'C', explanation: 'AC = √(576 + 49) = 25 cm. sin A = opposite/hypotenuse = BC/AC = 7/25.' },
    ],
  },
  {
    id: 'maths-applications-of-trigonometry-1',
    title: 'Some Applications of Trigonometry · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Some Applications of Trigonometry',
    minutes: 15,
    added: '2026-12-29',
    description: 'Heights and distances with 30°, 45° and 60°.',
    questions: [
      { q: 'A 10 m ladder leans against a vertical wall and makes 60° with the ground. How far is its foot from the wall?', options: ['20 m', '10√3 m', '5√3 m', '5 m'], answer: 'D', explanation: 'cos 60° = distance/10, so distance = 10 × 1/2 = 5 m.' },
      { q: 'The shadow of a tower on level ground is √3 times its height. What is the angle of elevation of the sun?', options: ['45°', '90°', '30°', '60°'], answer: 'C', explanation: 'tan θ = h/(√3h) = 1/√3, so θ = 30°.' },
      { q: 'From the top of a 50 m high lighthouse, the angle of depression of a boat is 45°. How far is the boat from the foot of the lighthouse?', options: ['25 m', '50 m', '50√3 m', '50/√3 m'], answer: 'B', explanation: 'tan 45° = 50/d = 1, so d = 50 m.' },
      { q: 'From a point 12 m from the foot of a tower, the angle of elevation of its top is 60°. How tall is the tower?', options: ['24 m', '12√3 m', '6√3 m', '4√3 m'], answer: 'B', explanation: 'tan 60° = h/12, so h = 12√3 m.' },
      { q: 'As you walk towards a tower on level ground, the angle of elevation of its top:', options: ['increases', 'stays the same', 'becomes 0°', 'decreases'], answer: 'A', explanation: 'The height stays fixed while the distance gets smaller, so tan θ = height/distance increases, and so does θ.' },
      { q: 'A kite is flying 60 m above the ground. Its string is straight and makes 60° with the ground. How long is the string?', options: ['60√3 m', '120 m', '40√3 m', '30√3 m'], answer: 'C', explanation: 'sin 60° = 60/L, so L = 120/√3 = 40√3 m.' },
      { q: 'A tree breaks in a storm. Its top bends to touch the ground 9 m from the foot, making 30° with the ground. How tall was the tree?', options: ['18 m', '3√3 m', '9√3 m', '6√3 m'], answer: 'C', explanation: 'Standing part = 9 tan 30° = 3√3 m. Broken part = 9/cos 30° = 6√3 m. Total = 9√3 m.' },
      { q: 'A tower is 20√3 m high. From a point on level ground its top is seen at 30°. After walking straight towards it, the angle becomes 60°. How far did the person walk?', options: ['20 m', '40 m', '20√3 m', '60 m'], answer: 'B', explanation: 'First distance = 20√3/tan 30° = 60 m. Second distance = 20√3/tan 60° = 20 m. Distance walked = 40 m.' },
      { q: 'An observer 1.6 m tall stands 18.4 m from a chimney and sees its top at an angle of elevation of 45°. How tall is the chimney?', options: ['20 m', '16.8 m', '21.6 m', '18.4 m'], answer: 'A', explanation: 'Height above eye level = 18.4 × tan 45° = 18.4 m. Total height = 18.4 + 1.6 = 20 m.' },
      { q: 'From the top of a cliff the angle of depression of a boat is 30°. What is the angle of elevation of the top of the cliff from the boat?', options: ['90°', '150°', '60°', '30°'], answer: 'D', explanation: 'The horizontal lines are parallel, so the two angles are alternate interior angles and are equal.' },
    ],
  },
  {
    id: 'maths-circles-1',
    title: 'Circles · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Circles',
    minutes: 15,
    added: '2026-12-29',
    description: 'Tangents to a circle and their properties.',
    questions: [
      { q: 'How many tangents can be drawn to a circle from a point inside it?', options: ['2', '1', 'Infinitely many', '0'], answer: 'D', explanation: 'Every line through an inside point cuts the circle at two points, so no tangent is possible.' },
      { q: 'A point P is 13 cm from the centre of a circle of radius 5 cm. What is the length of the tangent from P?', options: ['√194 cm', '8 cm', '12 cm', '18 cm'], answer: 'C', explanation: 'The radius is perpendicular to the tangent, so length = √(13² − 5²) = √144 = 12 cm.' },
      { q: 'PA and PB are tangents to a circle with centre O. If ∠APB = 80°, what is ∠AOB?', options: ['160°', '40°', '80°', '100°'], answer: 'D', explanation: '∠OAP = ∠OBP = 90°, so ∠AOB = 360° − 90° − 90° − 80° = 100°.' },
      { q: 'PA and PB are tangents to a circle with centre O. If ∠APB = 50°, what is ∠OAB?', options: ['40°', '25°', '50°', '65°'], answer: 'B', explanation: 'PA = PB, so ∠PAB = (180° − 50°)/2 = 65°. ∠OAB = 90° − 65° = 25°.' },
      { q: 'Two concentric circles have radii 13 cm and 5 cm. What is the length of a chord of the larger circle that touches the smaller circle?', options: ['24 cm', '12 cm', '16 cm', '18 cm'], answer: 'A', explanation: 'Half the chord = √(13² − 5²) = 12 cm. The radius to the point of contact bisects the chord, so its length is 24 cm.' },
      { q: 'A quadrilateral ABCD is drawn with all four sides touching a circle. If AB = 6 cm, BC = 7 cm and CD = 4 cm, what is AD?', options: ['4 cm', '9 cm', '5 cm', '3 cm'], answer: 'D', explanation: 'Tangents from each vertex are equal, so AB + CD = BC + AD. 6 + 4 = 7 + AD gives AD = 3 cm.' },
      { q: 'The tangents drawn at the two ends of a diameter of a circle are:', options: ['intersecting at the centre', 'parallel to each other', 'intersecting on the circle', 'perpendicular to each other'], answer: 'B', explanation: 'Both tangents are perpendicular to the same diameter, so they are parallel.' },
      { q: 'How many tangents of a circle are parallel to a given secant?', options: ['2', 'Infinitely many', '0', '1'], answer: 'A', explanation: 'There are exactly two, one on each side of the centre, at the two ends of the diameter perpendicular to the secant.' },
      { q: 'A circle is inscribed in a right triangle with sides 5 cm, 12 cm and 13 cm. What is its radius?', options: ['3 cm', '2 cm', '2.5 cm', '4 cm'], answer: 'B', explanation: 'By equal tangents, r = (5 + 12 − 13)/2 = 2 cm.' },
      { q: 'A tangent PT of length 24 cm is drawn to a circle with centre O. If OP = 25 cm, what is the radius?', options: ['12 cm', '10 cm', '7 cm', '1 cm'], answer: 'C', explanation: 'OT ⊥ PT, so OT = √(25² − 24²) = √49 = 7 cm.' },
    ],
  },
  {
    id: 'maths-areas-related-to-circles-1',
    title: 'Areas Related to Circles · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Areas Related to Circles',
    minutes: 15,
    added: '2026-12-29',
    description: 'Arc length, sectors and segments.',
    questions: [
      { q: 'The circumference of a circle is 44 cm. What is the area of a quadrant of it? (π = 22/7)', options: ['19.25 cm²', '38.5 cm²', '77 cm²', '154 cm²'], answer: 'B', explanation: '2πr = 44 gives r = 7 cm. Quadrant = (1/4) × (22/7) × 49 = 38.5 cm².' },
      { q: 'What is the length of an arc of a circle of radius 21 cm with central angle 60°? (π = 22/7)', options: ['66 cm', '11 cm', '44 cm', '22 cm'], answer: 'D', explanation: 'Arc = (60/360) × 2 × (22/7) × 21 = 22 cm.' },
      { q: 'What is the area of a sector of radius 14 cm and central angle 45°? (π = 22/7)', options: ['38.5 cm²', '154 cm²', '77 cm²', '308 cm²'], answer: 'C', explanation: 'Area = (45/360) × (22/7) × 196 = 616/8 = 77 cm².' },
      { q: 'The minute hand of a clock is 21 cm long. What area does it sweep in 10 minutes? (π = 22/7)', options: ['132 cm²', '231 cm²', '115.5 cm²', '462 cm²'], answer: 'B', explanation: 'In 10 minutes it turns 60°. Area = (60/360) × (22/7) × 441 = 231 cm².' },
      { q: 'A sector has radius 7 cm and arc length 11 cm. What is its perimeter?', options: ['25 cm', '38.5 cm', '22 cm', '18 cm'], answer: 'A', explanation: 'Perimeter = arc + 2 × radius = 11 + 14 = 25 cm.' },
      { q: 'A chord of a circle of radius 10 cm subtends 90° at the centre. What is the area of the minor segment? (π = 3.14)', options: ['78.5 cm²', '50 cm²', '21.5 cm²', '28.5 cm²'], answer: 'D', explanation: 'Sector = (1/4) × 3.14 × 100 = 78.5 cm². Triangle = (1/2) × 10 × 10 = 50 cm². Segment = 28.5 cm².' },
      { q: 'The area of the major segment of a circle of radius r is equal to:', options: ['area of the minor segment + area of the triangle', 'πr² − area of the minor sector', 'πr² − area of the minor segment', 'area of the minor sector − area of the triangle'], answer: 'C', explanation: 'The minor and major segments together make the whole circle, so major segment = πr² − minor segment.' },
      { q: 'The radius of a sector is doubled and its central angle stays the same. Its area becomes:', options: ['4 times', '8 times', '3 times', '2 times'], answer: 'A', explanation: 'Sector area is proportional to r², so doubling r makes the area 2² = 4 times.' },
      { q: 'A goat is tied to one corner of a large square field with a 14 m rope. What area of the field can it graze? (π = 22/7; each side is longer than 14 m)', options: ['154 m²', '616 m²', '77 m²', '308 m²'], answer: 'A', explanation: 'It can graze a quadrant of radius 14 m. Area = (1/4) × (22/7) × 196 = 154 m².' },
      { q: 'The area of a sector is one-sixth of the area of its circle. What is its central angle?', options: ['45°', '30°', '90°', '60°'], answer: 'D', explanation: 'θ/360° = 1/6, so θ = 60°.' },
    ],
  },
  {
    id: 'maths-surface-areas-and-volumes-1',
    title: 'Surface Areas and Volumes · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Surface Areas and Volumes',
    minutes: 15,
    added: '2026-12-29',
    description: 'Combined solids made of cubes, cylinders, cones and spheres.',
    questions: [
      { q: 'Two cubes of edge 6 cm are joined end to end. What is the surface area of the cuboid formed?', options: ['288 cm²', '432 cm²', '396 cm²', '360 cm²'], answer: 'D', explanation: 'The cuboid is 12 × 6 × 6 cm. Surface area = 2(72 + 36 + 72) = 360 cm².' },
      { q: 'A toy is a cone fixed on a hemisphere, both of radius 3 cm. The height of the cone is 4 cm. What is the total surface area of the toy?', options: ['45π cm²', '33π cm²', '42π cm²', '24π cm²'], answer: 'B', explanation: 'Slant height = √(9 + 16) = 5 cm. Area = πrl + 2πr² = 15π + 18π = 33π cm².' },
      { q: 'What is the volume of a hemisphere of radius r?', options: ['2πr³', '(2/3)πr³', '(1/3)πr³', '(4/3)πr³'], answer: 'B', explanation: 'It is half the volume of a sphere: (1/2) × (4/3)πr³ = (2/3)πr³.' },
      { q: 'A capsule is a cylinder of radius r and height h with a hemisphere of radius r at each end. What is its surface area?', options: ['πrh + 4πr²', '2πrh + 2πr²', '2πrh + 4πr²', '2πrh + 6πr²'], answer: 'C', explanation: 'Curved surface of the cylinder is 2πrh, and the two hemispheres give 2 × 2πr² = 4πr².' },
      { q: 'A solid is a cylinder of radius 3 cm and height 10 cm with a cone of the same radius and height 4 cm on top. What is its volume?', options: ['126π cm³', '90π cm³', '94π cm³', '102π cm³'], answer: 'D', explanation: 'Cylinder = π × 9 × 10 = 90π. Cone = (1/3)π × 9 × 4 = 12π. Total = 102π cm³.' },
      { q: 'A cone has base radius 5 cm and height 12 cm. What is its slant height?', options: ['17 cm', '7 cm', '15 cm', '13 cm'], answer: 'D', explanation: 'l = √(5² + 12²) = √169 = 13 cm.' },
      { q: 'A cone of the same base and height is hollowed out of a solid cylinder. What fraction of the cylinder’s volume is left?', options: ['1/2', '2/3', '1/3', '3/4'], answer: 'B', explanation: 'The cone is 1/3 of the cylinder, so 1 − 1/3 = 2/3 is left.' },
      { q: 'A tent is a cylinder with a conical top of the same radius. The canvas needed (without the floor) is equal to:', options: ['curved surface of cylinder + curved surface of cone', 'curved surface of cylinder + total surface of cone', 'total surface of cylinder + curved surface of cone', 'total surface of cylinder + total surface of cone'], answer: 'A', explanation: 'The bases are not covered with canvas, so only the two curved surfaces are added.' },
      { q: 'A hemispherical hollow of diameter l is cut from one face of a cube of edge l. What is the surface area of the remaining solid?', options: ['6l² − πl²/4', '6l² + πl²/2', '6l² + πl²/4', '6l²'], answer: 'C', explanation: 'Remove the circle π(l/2)² and add the curved surface 2π(l/2)². Area = 6l² + π(l/2)² = 6l² + πl²/4.' },
      { q: 'What is the volume of the largest sphere that can be carved out of a cube of edge 6 cm?', options: ['36π cm³', '72π cm³', '288π cm³', '27π cm³'], answer: 'A', explanation: 'The diameter equals the edge, so r = 3 cm. Volume = (4/3)π × 27 = 36π cm³.' },
    ],
  },
  {
    id: 'maths-statistics-1',
    title: 'Statistics · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Statistics',
    minutes: 15,
    added: '2026-12-29',
    description: 'Mean, median and mode of grouped data.',
    questions: [
      { q: 'What is the class mark of the class 35–55?', options: ['45', '90', '40', '20'], answer: 'A', explanation: 'Class mark = (35 + 55)/2 = 45.' },
      { q: 'The median of a data set is 25 and its mean is 24. Using the empirical relation, what is the mode?', options: ['26', '27', '24.5', '23'], answer: 'B', explanation: 'Mode = 3 × median − 2 × mean = 75 − 48 = 27.' },
      { q: 'Marks 0–10, 10–20, 20–30 and 30–40 have frequencies 5, 8, 12 and 7. Which is the modal class?', options: ['20–30', '10–20', '0–10', '30–40'], answer: 'A', explanation: 'The modal class is the one with the highest frequency, which is 12 for 20–30.' },
      { q: 'Classes 0–10, 10–20, 20–30 and 30–40 have frequencies 5, 9, 15 and 11. Which is the median class?', options: ['30–40', '20–30', '0–10', '10–20'], answer: 'B', explanation: 'n = 40, so n/2 = 20. Cumulative frequencies are 5, 14, 29, 40. The first one above 20 is 29, for 20–30.' },
      { q: 'The modal class is 30–40 with frequency 16. The class before it has frequency 10 and the class after it 12. What is the mode?', options: ['34', '35', '36', '33.75'], answer: 'C', explanation: 'Mode = 30 + [(16 − 10)/(2 × 16 − 10 − 12)] × 10 = 30 + (6/10) × 10 = 36.' },
      { q: 'For grouped data, the median class is 40–50 with frequency 10, the cumulative frequency before it is 20 and n = 50. What is the median?', options: ['44', '50', '45', '42.5'], answer: 'C', explanation: 'Median = 40 + [(25 − 20)/10] × 10 = 45.' },
      { q: 'Classes 0–10, 10–20 and 20–30 have frequencies 2, 3 and 5. What is the mean?', options: ['16', '18', '20', '15'], answer: 'B', explanation: 'Class marks are 5, 15, 25. Mean = (10 + 45 + 125)/10 = 18.' },
      { q: 'In the assumed mean method with assumed mean a, the deviation dᵢ is:', options: ['fᵢxᵢ', 'xᵢ + a', '(xᵢ − a)/h', 'xᵢ − a'], answer: 'D', explanation: 'dᵢ = xᵢ − a. The form (xᵢ − a)/h is uᵢ, used in the step-deviation method.' },
      { q: 'Which measure of central tendency is affected most by extreme values?', options: ['Mode', 'Median and mode equally', 'Median', 'Mean'], answer: 'D', explanation: 'The mean uses every value, so one very large or very small value changes it a lot.' },
      { q: 'A shop owner wants to know which shoe size sells the most. Which measure should be used?', options: ['Mode', 'Median', 'Mean', 'Range'], answer: 'A', explanation: 'The mode is the most frequent value, so it gives the size sold most often.' },
    ],
  },
  {
    id: 'maths-probability-1',
    title: 'Probability · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Probability',
    minutes: 15,
    added: '2026-12-29',
    description: 'Coins, dice, cards and simple events.',
    questions: [
      { q: 'Which of these cannot be the probability of an event?', options: ['2/3', '1.3', '15%', '0.7'], answer: 'B', explanation: 'A probability always lies from 0 to 1. 1.3 is more than 1.' },
      { q: 'If P(E) = 0.37, what is P(not E)?', options: ['0.37', '1.37', '0.63', '0.73'], answer: 'C', explanation: 'P(not E) = 1 − P(E) = 1 − 0.37 = 0.63.' },
      { q: 'One card is drawn from a well-shuffled deck of 52. What is the probability that it is a king?', options: ['4/13', '1/52', '1/13', '1/26'], answer: 'C', explanation: 'There are 4 kings, so the probability is 4/52 = 1/13.' },
      { q: 'Two fair coins are tossed together. What is the probability of getting at least one head?', options: ['3/4', '1/2', '1', '1/4'], answer: 'A', explanation: 'Outcomes are HH, HT, TH, TT. Three of the four have at least one head.' },
      { q: 'Two fair dice are thrown together. What is the probability that the sum is 8?', options: ['7/36', '1/9', '1/6', '5/36'], answer: 'D', explanation: 'The pairs are (2,6), (3,5), (4,4), (5,3), (6,2): 5 outcomes out of 36.' },
      { q: 'One card is drawn from a well-shuffled deck of 52. What is the probability that it is a red face card?', options: ['3/13', '3/26', '1/26', '3/52'], answer: 'B', explanation: 'Jack, queen and king of hearts and diamonds make 6 cards. 6/52 = 3/26.' },
      { q: 'What is the probability of a sure event?', options: ['0', '1/2', '1', '100'], answer: 'C', explanation: 'A sure event always happens, so its probability is 1.' },
      { q: 'Tickets are numbered 1 to 20 and one is drawn at random. What is the probability that its number is a multiple of 3 or 5?', options: ['2/5', '1/2', '11/20', '9/20'], answer: 'D', explanation: 'Multiples are 3, 5, 6, 9, 10, 12, 15, 18, 20: nine numbers. Probability = 9/20.' },
      { q: 'A bag has 5 red balls and some blue balls. The probability of drawing a blue ball is twice that of a red ball. How many blue balls are there?', options: ['15', '10', '5', '20'], answer: 'B', explanation: 'Both probabilities have the same total below, so blue = 2 × red = 2 × 5 = 10.' },
      { q: 'A box of 200 bulbs has 12 defective ones. One bulb is taken out at random. What is the probability that it is not defective?', options: ['47/50', '3/50', '12/47', '22/25'], answer: 'A', explanation: 'Good bulbs = 200 − 12 = 188. Probability = 188/200 = 47/50.' },
    ],
  },
  // ---- Science, in syllabus order ----
  {
    id: 'science-chemical-reactions-1',
    title: 'Chemical Reactions and Equations · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Chemical Reactions and Equations',
    minutes: 6,
    added: '2026-12-11',
    description: 'Types of reactions, balancing and everyday examples. A quick sample test.',
    questions: [
      { q: 'Rusting of iron is an example of which process?', options: ['Reduction', 'Oxidation', 'Decomposition', 'Neutralisation'], answer: 'B', explanation: 'Iron combines with oxygen (in the presence of moisture) to form iron oxide, so iron is oxidised.' },
      { q: 'CaO + H₂O → Ca(OH)₂ is which type of reaction?', options: ['Combination', 'Decomposition', 'Displacement', 'Double displacement'], answer: 'A', explanation: 'Two reactants combine to form a single product, so it is a combination reaction.' },
      { q: 'Fe + CuSO₄ → FeSO₄ + Cu is an example of:', options: ['Combination reaction', 'Decomposition reaction', 'Displacement reaction', 'Double displacement reaction'], answer: 'C', explanation: 'Iron is more reactive than copper, so it displaces copper from copper sulphate solution.' },
      { q: 'Which gas is released when zinc reacts with dilute sulphuric acid?', options: ['Oxygen', 'Carbon dioxide', 'Sulphur dioxide', 'Hydrogen'], answer: 'D', explanation: 'Zn + H₂SO₄ → ZnSO₄ + H₂. The gas given off is hydrogen.' },
      { q: 'Which of these chemical equations is balanced?', options: ['H₂ + O₂ → H₂O', '2H₂ + O₂ → 2H₂O', 'H₂ + 2O₂ → 2H₂O', '2H₂ + 2O₂ → H₂O'], answer: 'B', explanation: 'In 2H₂ + O₂ → 2H₂O there are 4 hydrogen atoms and 2 oxygen atoms on each side.' },
      { q: 'Silver chloride turns grey in sunlight. This is a:', options: ['Combination reaction', 'Decomposition reaction caused by light', 'Displacement reaction', 'Neutralisation reaction'], answer: 'B', explanation: '2AgCl → 2Ag + Cl₂ in sunlight. One substance breaks into simpler ones using light energy.' },
    ],
  },
  {
    id: 'science-chemical-reactions-2',
    title: 'Chemical Reactions and Equations · Test 2',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Chemical Reactions and Equations',
    minutes: 10,
    added: '2026-12-29',
    description: 'Equations, types of reactions, oxidation and reduction.',
    questions: [
      { q: 'Magnesium ribbon burns in air with a dazzling white flame. What is the white powder formed?', options: ['Magnesium sulphate', 'Magnesium hydroxide', 'Magnesium oxide', 'Magnesium chloride'], answer: 'C', explanation: '2Mg + O₂ → 2MgO. The white powder is magnesium oxide.' },
      { q: 'Which of these is an exothermic process?', options: ['Decomposition of calcium carbonate', 'Respiration', 'Electrolysis of water', 'Photosynthesis'], answer: 'B', explanation: 'Respiration releases energy from glucose. The other three need energy in the form of light, electricity or heat.' },
      { q: 'In the balanced equation a Fe + b H₂O → Fe₃O₄ + 4H₂, the values of a and b are:', options: ['2 and 4', '3 and 2', '4 and 3', '3 and 4'], answer: 'D', explanation: 'Fe₃O₄ has 3 Fe and 4 O atoms, so 3Fe + 4H₂O → Fe₃O₄ + 4H₂.' },
      { q: 'Green ferrous sulphate crystals are heated strongly. Which reddish-brown solid is left behind?', options: ['Fe₃O₄', 'FeO', 'Fe₂O₃', 'FeS'], answer: 'C', explanation: '2FeSO₄ → Fe₂O₃ + SO₂ + SO₃. Ferric oxide, Fe₂O₃, is the reddish-brown solid.' },
      { q: 'Which gas forms the brown fumes when lead nitrate is heated?', options: ['Nitrogen', 'Sulphur dioxide', 'Nitrogen dioxide', 'Oxygen'], answer: 'C', explanation: '2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂. Nitrogen dioxide is brown.' },
      { q: 'Sodium sulphate solution is mixed with barium chloride solution. What is the white precipitate?', options: ['Barium sulphate', 'Sodium chloride', 'Sodium sulphide', 'Barium sulphide'], answer: 'A', explanation: 'Na₂SO₄ + BaCl₂ → BaSO₄ + 2NaCl. Barium sulphate is insoluble in water.' },
      { q: 'In the reaction CuO + H₂ → Cu + H₂O, which substance is reduced?', options: ['CuO', 'H₂O', 'Cu', 'H₂'], answer: 'A', explanation: 'CuO loses oxygen, so it is reduced. Hydrogen gains oxygen, so it is oxidised.' },
      { q: 'Why are packets of chips filled with nitrogen gas?', options: ['To make the chips taste salty', 'To prevent the oil from being oxidised', 'To help the oil react with oxygen', 'To increase the weight of the packet'], answer: 'B', explanation: 'Fats and oils become rancid when oxidised. Nitrogen keeps oxygen away and is unreactive here.' },
      { q: 'During electrolysis of water, what is the ratio of the volumes of hydrogen and oxygen collected?', options: ['1 : 1', '2 : 1', '1 : 2', '8 : 1'], answer: 'B', explanation: '2H₂O → 2H₂ + O₂. Two volumes of hydrogen form for each volume of oxygen.' },
      { q: 'Copper powder turns black when heated in air because of the formation of:', options: ['copper sulphate', 'carbon', 'copper carbonate', 'copper(II) oxide'], answer: 'D', explanation: '2Cu + O₂ → 2CuO. Copper(II) oxide is black.' },
    ],
  },
  {
    id: 'science-acids-bases-salts-1',
    title: 'Acids, Bases and Salts · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Acids, Bases and Salts',
    minutes: 10,
    added: '2026-12-29',
    description: 'pH, indicators and useful salts.',
    questions: [
      { q: 'A solution turns red litmus blue. Its pH is likely to be:', options: ['10', '5', '4', '1'], answer: 'A', explanation: 'Bases turn red litmus blue, and bases have a pH above 7.' },
      { q: 'Which solution has the highest concentration of H⁺ ions?', options: ['pH 7', 'pH 2', 'pH 5', 'pH 11'], answer: 'B', explanation: 'The lower the pH, the higher the concentration of H⁺ ions.' },
      { q: 'Crushed egg shells fizz when dilute hydrochloric acid is added. Which gas is given off?', options: ['Chlorine', 'Hydrogen', 'Carbon dioxide', 'Oxygen'], answer: 'C', explanation: 'Egg shells contain calcium carbonate. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.' },
      { q: 'What is the chemical formula of plaster of Paris?', options: ['CaCO₃', 'CaSO₄·5H₂O', 'CaSO₄·½H₂O', 'CaSO₄·2H₂O'], answer: 'C', explanation: 'Heating gypsum, CaSO₄·2H₂O, at 373 K gives calcium sulphate hemihydrate, CaSO₄·½H₂O.' },
      { q: 'Bleaching powder is made by the action of chlorine on:', options: ['washing soda', 'dry slaked lime', 'gypsum', 'limestone'], answer: 'B', explanation: 'Chlorine reacts with dry slaked lime, Ca(OH)₂, to give bleaching powder.' },
      { q: 'Tooth enamel starts to corrode when the pH in the mouth falls below:', options: ['5.5', '8.5', '7.4', '6.8'], answer: 'A', explanation: 'Enamel (calcium hydroxyapatite) starts corroding when the pH of the mouth is lower than 5.5.' },
      { q: 'Which three products are formed in the chlor-alkali process?', options: ['Sodium chloride, oxygen and hydrogen', 'Sodium carbonate, chlorine and carbon dioxide', 'Sodium hydroxide, oxygen and chlorine', 'Sodium hydroxide, chlorine and hydrogen'], answer: 'D', explanation: '2NaCl + 2H₂O → 2NaOH + Cl₂ + H₂, when electricity is passed through brine.' },
      { q: 'How many molecules of water of crystallisation are there in one formula unit of washing soda?', options: ['7', '5', '2', '10'], answer: 'D', explanation: 'Washing soda is Na₂CO₃·10H₂O.' },
      { q: 'Dry HCl gas does not change the colour of dry blue litmus paper because:', options: ['it is a base', 'it is a neutral gas', 'it gives H⁺ ions only when water is present', 'blue litmus works only with bases'], answer: 'C', explanation: 'HCl separates into ions in water: HCl + H₂O → H₃O⁺ + Cl⁻. Without water there are no H⁺ ions to act on litmus.' },
      { q: 'Which of these is used as an antacid to treat indigestion?', options: ['Magnesium hydroxide', 'Sodium hydroxide', 'Hydrochloric acid', 'Sodium chloride'], answer: 'A', explanation: 'Magnesium hydroxide (milk of magnesia) is a mild base that neutralises extra acid in the stomach. Sodium hydroxide is far too corrosive.' },
    ],
  },
  {
    id: 'science-metals-and-non-metals-1',
    title: 'Metals and Non-metals · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Metals and Non-metals',
    minutes: 10,
    added: '2026-12-29',
    description: 'Properties, reactivity series, extraction and corrosion.',
    questions: [
      { q: 'Which metal is a liquid at room temperature?', options: ['Sodium', 'Lead', 'Magnesium', 'Mercury'], answer: 'D', explanation: 'Mercury is the metal that is liquid at ordinary room temperature.' },
      { q: 'Which metal is stored under kerosene?', options: ['Sodium', 'Zinc', 'Iron', 'Copper'], answer: 'A', explanation: 'Sodium reacts so vigorously with oxygen and water that it can catch fire in the open, so it is kept in kerosene.' },
      { q: 'Which of these is an amphoteric oxide?', options: ['CO₂', 'Al₂O₃', 'Na₂O', 'CaO'], answer: 'B', explanation: 'Aluminium oxide reacts with both acids and bases. Na₂O and CaO are basic, and CO₂ is acidic.' },
      { q: 'Which metal does not react with dilute hydrochloric acid?', options: ['Magnesium', 'Iron', 'Zinc', 'Copper'], answer: 'D', explanation: 'Copper is below hydrogen in the reactivity series, so it cannot displace hydrogen from dilute acids.' },
      { q: 'Heating a sulphide ore strongly in excess air to change it into an oxide is called:', options: ['galvanisation', 'calcination', 'electrolytic refining', 'roasting'], answer: 'D', explanation: 'Roasting is used for sulphide ores. Calcination, heating in limited air, is used for carbonate ores.' },
      { q: 'In the electrolytic refining of copper, the anode is made of:', options: ['graphite', 'pure copper', 'impure copper', 'zinc'], answer: 'C', explanation: 'Impure copper at the anode dissolves, and pure copper is deposited on the cathode.' },
      { q: 'Which statement about ionic compounds is correct?', options: ['They conduct electricity when molten', 'They conduct electricity when solid', 'They dissolve easily in petrol', 'They have low melting points'], answer: 'A', explanation: 'In the molten state the ions are free to move and carry current. In the solid the ions are fixed in place.' },
      { q: 'In the thermit reaction Fe₂O₃ + 2Al → 2Fe + Al₂O₃, which is the reducing agent?', options: ['Iron', 'Aluminium', 'Aluminium oxide', 'Iron(III) oxide'], answer: 'B', explanation: 'Aluminium removes oxygen from Fe₂O₃. The molten iron formed is used to join railway tracks.' },
      { q: 'Solder is an alloy of:', options: ['copper and tin', 'iron and carbon', 'lead and tin', 'copper and zinc'], answer: 'C', explanation: 'Solder has a low melting point and is used to weld electrical wires. Copper and tin give bronze, copper and zinc give brass.' },
      { q: 'In which case will a displacement reaction take place?', options: ['Zinc in copper sulphate solution', 'Copper in iron(II) sulphate solution', 'Copper in zinc sulphate solution', 'Silver in copper sulphate solution'], answer: 'A', explanation: 'Zinc is more reactive than copper: Zn + CuSO₄ → ZnSO₄ + Cu. In the others the metal added is less reactive.' },
    ],
  },
  {
    id: 'science-carbon-and-its-compounds-1',
    title: 'Carbon and its Compounds · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Carbon and its Compounds',
    minutes: 10,
    added: '2026-12-29',
    description: 'Bonding, functional groups, ethanol, ethanoic acid and soaps.',
    questions: [
      { q: 'How many covalent bonds are there in a molecule of ethane, C₂H₆?', options: ['6', '7', '8', '5'], answer: 'B', explanation: 'There are 6 C–H bonds and 1 C–C bond, which makes 7.' },
      { q: 'Which functional group is present in butanone?', options: ['Aldehyde', 'Ketone', 'Alcohol', 'Carboxylic acid'], answer: 'B', explanation: 'The ending “-one” shows a ketone group, >C=O.' },
      { q: 'What is the general formula of alkynes?', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₊₁OH', 'CₙH₂ₙ₋₂'], answer: 'D', explanation: 'Alkynes have a triple bond and follow CₙH₂ₙ₋₂, for example ethyne, C₂H₂.' },
      { q: 'Two consecutive members of a homologous series differ by:', options: ['a –CH₄ unit', 'a –CH₃ unit', 'a –C₂H₄– unit', 'a –CH₂– unit'], answer: 'D', explanation: 'For example, CH₄ and C₂H₆ differ by CH₂, which is 14 u.' },
      { q: 'Ethanol is heated at 443 K with excess concentrated sulphuric acid. What is the main product?', options: ['Ethane', 'Methane', 'Ethene', 'Ethanoic acid'], answer: 'C', explanation: 'The acid acts as a dehydrating agent: C₂H₅OH → C₂H₄ + H₂O.' },
      { q: 'Ethanoic acid reacts with ethanol in the presence of an acid to give a sweet-smelling substance. This reaction is called:', options: ['esterification', 'hydrogenation', 'neutralisation', 'saponification'], answer: 'A', explanation: 'An acid and an alcohol give an ester and water. Saponification is the reverse type, where an ester reacts with an alkali.' },
      { q: 'Which catalyst is commonly used to change vegetable oil into solid fat by adding hydrogen?', options: ['Nickel', 'Concentrated sulphuric acid', 'Sodium hydroxide', 'Potassium permanganate'], answer: 'A', explanation: 'Unsaturated oils add hydrogen in the presence of a nickel or palladium catalyst.' },
      { q: 'In a soap micelle in water, the hydrocarbon tails of the soap molecules point:', options: ['outwards, towards the water', 'along the surface of the water', 'in random directions', 'inwards, towards the oily dirt'], answer: 'D', explanation: 'The tails are water-repelling and stay in the oil at the centre. The ionic ends face the water.' },
      { q: 'Which hydrocarbon can undergo an addition reaction?', options: ['C₃H₆', 'CH₄', 'C₂H₆', 'C₃H₈'], answer: 'A', explanation: 'C₃H₆ (propene) is unsaturated and has a double bond. The other three are saturated.' },
      { q: 'Which reagent oxidises ethanol to ethanoic acid?', options: ['Sodium chloride solution', 'Concentrated sulphuric acid', 'Alkaline potassium permanganate', 'Nickel powder'], answer: 'C', explanation: 'Alkaline KMnO₄ (or acidified K₂Cr₂O₇) with heat adds oxygen to ethanol. It is an oxidising agent.' },
    ],
  },
  {
    id: 'science-life-processes-1',
    title: 'Life Processes · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Life Processes',
    minutes: 10,
    added: '2026-12-29',
    description: 'Nutrition, respiration, transport and excretion.',
    questions: [
      { q: 'The enzyme pepsin in the stomach digests:', options: ['starch', 'fats', 'proteins', 'cellulose'], answer: 'C', explanation: 'Pepsin works in the acidic medium of the stomach and breaks down proteins.' },
      { q: 'Which organ produces bile juice?', options: ['Small intestine', 'Gall bladder', 'Liver', 'Pancreas'], answer: 'C', explanation: 'Bile is made in the liver. The gall bladder only stores it.' },
      { q: 'The opening and closing of stomata is controlled by:', options: ['companion cells', 'root hair cells', 'sieve tubes', 'guard cells'], answer: 'D', explanation: 'Guard cells swell when water enters, which opens the pore, and shrink when they lose water, which closes it.' },
      { q: 'Muscle cramps during heavy exercise are linked to the build-up of:', options: ['starch', 'lactic acid', 'urea', 'ethanol'], answer: 'B', explanation: 'When oxygen is short, muscle cells break pyruvate down into lactic acid.' },
      { q: 'Which blood vessel carries oxygenated blood from the lungs to the heart?', options: ['Vena cava', 'Aorta', 'Pulmonary artery', 'Pulmonary vein'], answer: 'D', explanation: 'Pulmonary veins bring oxygenated blood to the left atrium. They are the exception among veins.' },
      { q: 'During the day, which is the major force that pulls water up the xylem of a tall tree?', options: ['Transpiration pull', 'Pumping by the phloem', 'Translocation', 'Root pressure'], answer: 'A', explanation: 'Loss of water from the leaves creates a suction that pulls water up. Root pressure matters more at night.' },
      { q: 'What is the basic filtration unit of the kidney?', options: ['Alveolus', 'Villus', 'Neuron', 'Nephron'], answer: 'D', explanation: 'Each kidney has a large number of nephrons that filter blood and form urine.' },
      { q: 'Where in the cell is glucose broken down into pyruvate?', options: ['Cytoplasm', 'Chloroplast', 'Mitochondria', 'Nucleus'], answer: 'A', explanation: 'This first step takes place in the cytoplasm. In aerobic respiration pyruvate is then broken down in the mitochondria.' },
      { q: 'How many chambers does the heart of a fish have?', options: ['3', '2', '1', '4'], answer: 'B', explanation: 'Fish have a two-chambered heart. Blood goes through it only once in one cycle of the body.' },
      { q: 'What is the main job of the villi in the small intestine?', options: ['To increase the surface area for absorption', 'To produce bile', 'To store digested food', 'To kill germs in food'], answer: 'A', explanation: 'Villi are finger-like projections, richly supplied with blood vessels, that give a large area to absorb digested food.' },
    ],
  },
  {
    id: 'science-control-and-coordination-1',
    title: 'Control and Coordination · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Control and Coordination',
    minutes: 10,
    added: '2026-12-29',
    description: 'Nervous system, reflex action, plant movements and hormones.',
    questions: [
      { q: 'The tiny gap between two neurons is called a:', options: ['synapse', 'dendrite', 'axon', 'cell body'], answer: 'A', explanation: 'Chemicals released at the end of one neuron cross the synapse and start an impulse in the next one.' },
      { q: 'Which part of the brain maintains posture and balance?', options: ['Hypothalamus', 'Cerebellum', 'Cerebrum', 'Medulla'], answer: 'B', explanation: 'The cerebellum, in the hind-brain, controls precision of voluntary actions, posture and balance.' },
      { q: 'What is the correct path of a nerve impulse in a reflex arc?', options: ['Receptor → motor neuron → spinal cord → sensory neuron → effector', 'Receptor → sensory neuron → spinal cord → motor neuron → effector', 'Effector → sensory neuron → spinal cord → motor neuron → receptor', 'Spinal cord → receptor → sensory neuron → motor neuron → effector'], answer: 'B', explanation: 'Sensory neurons carry the message to the spinal cord, and motor neurons carry the response to a muscle or gland.' },
      { q: 'A plant shoot bends towards light because of the uneven distribution of which hormone?', options: ['Auxin', 'Insulin', 'Cytokinin', 'Abscisic acid'], answer: 'A', explanation: 'Auxin moves to the shaded side and makes the cells there grow longer, so the shoot bends towards light.' },
      { q: 'Iodine is needed in our diet to make which hormone?', options: ['Adrenaline', 'Insulin', 'Growth hormone', 'Thyroxin'], answer: 'D', explanation: 'The thyroid gland needs iodine to make thyroxin. A lack of iodine can cause goitre.' },
      { q: 'Which condition is caused when the body does not make enough insulin?', options: ['Dwarfism', 'Gigantism', 'Goitre', 'Diabetes'], answer: 'D', explanation: 'Insulin controls blood sugar. When there is too little, the sugar level in the blood rises.' },
      { q: 'Which plant hormone is responsible for the wilting of leaves?', options: ['Gibberellin', 'Cytokinin', 'Abscisic acid', 'Auxin'], answer: 'C', explanation: 'Abscisic acid inhibits growth, and its effects include wilting of leaves. The other three promote growth.' },
      { q: 'Which hormone prepares the body for an emergency by making the heart beat faster?', options: ['Insulin', 'Thyroxin', 'Adrenaline', 'Oestrogen'], answer: 'C', explanation: 'Adrenaline is released into the blood by the adrenal glands and prepares the body for “fight or flight”.' },
      { q: 'The growth of a pollen tube towards the ovule is an example of:', options: ['chemotropism', 'geotropism', 'hydrotropism', 'phototropism'], answer: 'A', explanation: 'The pollen tube grows in response to chemicals, so it is chemotropism.' },
      { q: 'Growth hormone is secreted by which gland?', options: ['Pancreas', 'Adrenal', 'Thyroid', 'Pituitary'], answer: 'D', explanation: 'The pituitary gland secretes growth hormone. Its deficiency in childhood causes dwarfism.' },
    ],
  },
  {
    id: 'science-how-do-organisms-reproduce-1',
    title: 'How do Organisms Reproduce? · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'How do Organisms Reproduce?',
    minutes: 10,
    added: '2026-12-29',
    description: 'Asexual and sexual reproduction, and reproductive health.',
    questions: [
      { q: 'Hydra commonly reproduces asexually by:', options: ['spore formation', 'budding', 'binary fission', 'multiple fission'], answer: 'B', explanation: 'A bud grows on the parent’s body by repeated cell division, matures and then separates.' },
      { q: 'Which method of reproduction does Plasmodium, the malarial parasite, use?', options: ['Multiple fission', 'Fragmentation', 'Budding', 'Binary fission'], answer: 'A', explanation: 'Plasmodium divides into many daughter cells at the same time, which is multiple fission.' },
      { q: 'In a flower, pollen grains are produced in the:', options: ['stigma', 'anther', 'ovary', 'filament'], answer: 'B', explanation: 'The anther is the part of the stamen that makes pollen grains.' },
      { q: 'After fertilisation, the ovary of a flower develops into the:', options: ['fruit', 'embryo', 'petal', 'seed'], answer: 'A', explanation: 'The ovary ripens into the fruit, and the ovules become the seeds.' },
      { q: 'In humans, fertilisation normally takes place in the:', options: ['ovary', 'vagina', 'uterus', 'fallopian tube'], answer: 'D', explanation: 'The egg meets the sperm in the fallopian tube (oviduct). The embryo is then implanted in the uterus.' },
      { q: 'Why are the testes located outside the abdominal cavity, in the scrotum?', options: ['Sperm formation needs a temperature higher than body temperature', 'To make more space for the kidneys', 'Sperm formation needs a temperature lower than body temperature', 'To keep them away from the urinary bladder'], answer: 'C', explanation: 'Sperms form best at a temperature a little lower than normal body temperature.' },
      { q: 'Through which tissue does the human embryo get nutrition from the mother’s blood?', options: ['Ovary', 'Placenta', 'Cervix', 'Fallopian tube'], answer: 'B', explanation: 'The placenta lets glucose and oxygen pass from mother to embryo, and waste pass the other way.' },
      { q: 'Which contraceptive method also helps to protect against sexually transmitted diseases?', options: ['Oral pills', 'Copper-T', 'Condom', 'Vasectomy'], answer: 'C', explanation: 'A condom is a barrier that prevents direct contact. The other methods only prevent pregnancy.' },
      { q: 'Which of these is a sexually transmitted disease caused by a virus?', options: ['HIV-AIDS', 'Syphilis', 'Gonorrhoea', 'Typhoid'], answer: 'A', explanation: 'AIDS is caused by HIV, a virus. Gonorrhoea and syphilis are caused by bacteria, and typhoid is not sexually transmitted.' },
      { q: 'New Bryophyllum plants can grow from buds present on its:', options: ['seeds', 'fruits', 'flowers', 'leaves'], answer: 'D', explanation: 'Buds form in the notches along the leaf margin. When they fall on moist soil they grow into new plants.' },
    ],
  },
  {
    id: 'science-heredity-1',
    title: 'Heredity · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Heredity',
    minutes: 10,
    added: '2026-12-29',
    description: 'Mendel’s experiments, dominant and recessive traits, sex determination.',
    questions: [
      { q: 'Which plant did Mendel use for his experiments on inheritance?', options: ['Wheat', 'Rose', 'Mustard', 'Garden pea'], answer: 'D', explanation: 'Mendel used the garden pea, which has clear contrasting traits such as tall/short and round/wrinkled.' },
      { q: 'A pure tall pea plant (TT) is crossed with a pure short one (tt). The F₁ plants are:', options: ['three-fourths tall and one-fourth short', 'half tall and half short', 'all tall', 'all short'], answer: 'C', explanation: 'Every F₁ plant is Tt. Tallness is dominant, so all of them are tall.' },
      { q: 'What is the ratio of tall to short plants in the F₂ generation of a monohybrid cross?', options: ['1 : 1', '3 : 1', '9 : 7', '1 : 3'], answer: 'B', explanation: 'Tt × Tt gives TT, Tt, Tt and tt. Three are tall and one is short.' },
      { q: 'In Mendel’s dihybrid cross, what is the ratio of the four types of seeds in the F₂ generation?', options: ['9 : 1 : 1 : 3', '1 : 1 : 1 : 1', '3 : 3 : 1 : 1', '9 : 3 : 3 : 1'], answer: 'D', explanation: 'The two pairs of traits are inherited independently, giving 9 : 3 : 3 : 1.' },
      { q: 'What decides the sex of a human child?', options: ['The temperature of the mother’s body', 'Whether the sperm carries an X or a Y chromosome', 'The food the mother eats', 'Whether the egg carries an X or a Y chromosome'], answer: 'B', explanation: 'All eggs carry X. A sperm with X gives a girl (XX) and a sperm with Y gives a boy (XY).' },
      { q: 'How many pairs of chromosomes are there in a normal human body cell?', options: ['44', '22', '23', '46'], answer: 'C', explanation: 'There are 46 chromosomes in 23 pairs: 22 pairs of autosomes and 1 pair of sex chromosomes.' },
      { q: 'When two Tt plants are crossed, what is the ratio TT : Tt : tt among the offspring?', options: ['2 : 1 : 1', '3 : 1 : 0', '1 : 2 : 1', '1 : 1 : 1'], answer: 'C', explanation: 'The combinations are TT, Tt, tT and tt, which gives 1 : 2 : 1.' },
      { q: 'A Tt pea plant is crossed with a tt plant. What percentage of the offspring is expected to be short?', options: ['50%', '75%', '0%', '25%'], answer: 'A', explanation: 'Half the offspring get Tt (tall) and half get tt (short).' },
      { q: 'A trait that shows in the F₁ generation even when only one copy of its gene is present is called:', options: ['dominant', 'recessive', 'variant', 'acquired'], answer: 'A', explanation: 'A dominant trait needs only one copy to be expressed. A recessive trait needs two.' },
      { q: 'A gene is a section of DNA that provides information for making:', options: ['one protein', 'one sugar', 'one fat', 'one vitamin'], answer: 'A', explanation: 'A section of DNA that has the information for one protein is called the gene for that protein.' },
    ],
  },
  {
    id: 'science-light-reflection-and-refraction-1',
    title: 'Light: Reflection and Refraction · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Light: Reflection and Refraction',
    minutes: 10,
    added: '2026-12-29',
    description: 'Mirrors, lenses, refractive index and power.',
    questions: [
      { q: 'The radius of curvature of a spherical mirror is 32 cm. What is its focal length?', options: ['16 cm', '32 cm', '8 cm', '64 cm'], answer: 'A', explanation: 'f = R/2 = 32/2 = 16 cm.' },
      { q: 'Why is a convex mirror used as a rear-view mirror in vehicles?', options: ['It gives a real image and a narrow field of view', 'It gives an enlarged and inverted image', 'It gives an image of exactly the same size', 'It gives an erect image and a wider field of view'], answer: 'D', explanation: 'A convex mirror always gives an erect, diminished image and shows a much larger area behind the vehicle.' },
      { q: 'An object is placed between the pole and the focus of a concave mirror. The image is:', options: ['real, inverted and diminished', 'virtual, erect and enlarged', 'real, inverted and enlarged', 'virtual, erect and diminished'], answer: 'B', explanation: 'Within the focus a concave mirror gives a virtual, erect and enlarged image behind the mirror, as in a shaving mirror.' },
      { q: 'The refractive index of glass is 1.5. What is the speed of light in it? (Speed in air = 3 × 10⁸ m/s)', options: ['2 × 10⁸ m/s', '3 × 10⁸ m/s', '4.5 × 10⁸ m/s', '1.5 × 10⁸ m/s'], answer: 'A', explanation: 'v = c/n = (3 × 10⁸)/1.5 = 2 × 10⁸ m/s.' },
      { q: 'What is the power of a concave lens of focal length 2 m?', options: ['−0.5 D', '+0.5 D', '−2 D', '+2 D'], answer: 'A', explanation: 'The focal length of a concave lens is negative. P = 1/f = 1/(−2) = −0.5 D.' },
      { q: 'An object is placed at 2F₁ of a convex lens. The image is:', options: ['virtual, erect and of the same size', 'virtual, erect and enlarged', 'real, inverted and enlarged', 'real, inverted and of the same size'], answer: 'D', explanation: 'The image forms at 2F₂ on the other side. It is real, inverted and equal in size to the object.' },
      { q: 'An object is 30 cm in front of a convex lens of focal length 20 cm. How far from the lens is the image?', options: ['10 cm', '60 cm', '12 cm', '50 cm'], answer: 'B', explanation: '1/v = 1/f + 1/u = 1/20 − 1/30 = 1/60, so v = +60 cm.' },
      { q: 'An object is 30 cm in front of a concave mirror of focal length 10 cm. Where is the image formed?', options: ['7.5 cm in front of the mirror', '20 cm in front of the mirror', '15 cm in front of the mirror', '15 cm behind the mirror'], answer: 'C', explanation: '1/v = 1/f − 1/u = −1/10 + 1/30 = −1/15, so v = −15 cm. The negative sign means it is in front.' },
      { q: 'The magnification produced by a plane mirror is +1. This means the image is:', options: ['inverted and of the same size', 'erect and enlarged', 'erect and of the same size', 'inverted and diminished'], answer: 'C', explanation: 'The positive sign shows an erect image, and the value 1 shows that its size equals that of the object.' },
      { q: 'A ray of light goes obliquely from air into glass. It:', options: ['turns back into the air', 'goes on without bending', 'bends towards the normal', 'bends away from the normal'], answer: 'C', explanation: 'Glass is optically denser than air, so light slows down and bends towards the normal.' },
    ],
  },
  {
    id: 'science-human-eye-and-colourful-world-1',
    title: 'The Human Eye and the Colourful World · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'The Human Eye and the Colourful World',
    minutes: 10,
    added: '2026-12-29',
    description: 'Eye defects, prism, dispersion and scattering.',
    questions: [
      { q: 'The focal length of the eye lens is changed by the action of the:', options: ['retina', 'ciliary muscles', 'pupil', 'iris'], answer: 'B', explanation: 'Ciliary muscles change the curvature of the eye lens, so near and far objects can both be focused.' },
      { q: 'What is the least distance of distinct vision for a young adult with normal vision?', options: ['25 m', '25 cm', '2.5 cm', '2.5 m'], answer: 'B', explanation: 'The near point of a normal eye is about 25 cm.' },
      { q: 'Myopia (short-sightedness) is corrected with a:', options: ['convex lens', 'plane glass plate', 'convex mirror', 'concave lens'], answer: 'D', explanation: 'In myopia the image forms in front of the retina. A concave lens diverges the rays so that the image falls on the retina.' },
      { q: 'In a hypermetropic eye, the image of a nearby object is formed:', options: ['behind the retina', 'on the cornea', 'in front of the retina', 'on the iris'], answer: 'A', explanation: 'The eye cannot converge the rays enough, so they would meet behind the retina. A convex lens corrects this.' },
      { q: 'The far point of a myopic person is 50 cm. What is the power of the lens needed to see distant objects clearly?', options: ['−2 D', '+2 D', '−0.5 D', '+0.5 D'], answer: 'A', explanation: 'The lens must have f = −50 cm = −0.5 m. P = 1/(−0.5) = −2 D.' },
      { q: 'When white light passes through a glass prism, which colour bends the least?', options: ['Blue', 'Violet', 'Green', 'Red'], answer: 'D', explanation: 'Red light bends the least and violet bends the most.' },
      { q: 'Why do stars twinkle?', options: ['Dispersion of starlight in space', 'Stars switching on and off', 'Atmospheric refraction of starlight', 'Reflection of starlight by the moon'], answer: 'C', explanation: 'Starlight is refracted continuously through changing layers of air, so its apparent position and brightness keep changing.' },
      { q: 'Why does the sky look dark to an astronaut in space?', options: ['There is no atmosphere to scatter sunlight', 'Space absorbs all blue light', 'The earth blocks all sunlight', 'The sun does not shine in space'], answer: 'A', explanation: 'The sky looks blue from the ground because air scatters blue light. Without air there is no scattering.' },
      { q: 'Because of atmospheric refraction, the sun is visible to us before the actual sunrise by about:', options: ['20 minutes', '2 seconds', '8 minutes', '2 minutes'], answer: 'D', explanation: 'The sun appears about 2 minutes before the actual sunrise and stays visible about 2 minutes after the actual sunset.' },
      { q: 'A beam of sunlight becomes visible in a smoke-filled room because of:', options: ['dispersion of light', 'refraction of light', 'scattering of light', 'total internal reflection'], answer: 'C', explanation: 'The tiny smoke particles scatter the light. This is the Tyndall effect.' },
    ],
  },
  {
    id: 'science-electricity-1',
    title: 'Electricity · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Electricity',
    minutes: 10,
    added: '2026-12-29',
    description: 'Ohm’s law, resistance, circuits, heating and power.',
    questions: [
      { q: 'A current of 0.5 A flows through a bulb for 10 minutes. How much charge flows?', options: ['50 C', '300 C', '3000 C', '5 C'], answer: 'B', explanation: 'Q = It = 0.5 × (10 × 60) = 300 C.' },
      { q: 'A potential difference of 12 V sends a current of 3 A through a conductor. What is its resistance?', options: ['15 Ω', '36 Ω', '4 Ω', '0.25 Ω'], answer: 'C', explanation: 'By Ohm’s law R = V/I = 12/3 = 4 Ω.' },
      { q: 'The length of a wire is doubled and its area of cross-section is halved. Its resistance becomes:', options: ['the same as before', '2 times', '4 times', 'half'], answer: 'C', explanation: 'R = ρl/A. With 2l and A/2, R becomes 2 × 2 = 4 times.' },
      { q: 'Resistors of 6 Ω and 3 Ω are connected in parallel. What is the equivalent resistance?', options: ['0.5 Ω', '9 Ω', '4.5 Ω', '2 Ω'], answer: 'D', explanation: '1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω.' },
      { q: 'Resistors of 2 Ω, 3 Ω and 5 Ω are connected in series to a 20 V battery. What is the current in the circuit?', options: ['0.5 A', '10 A', '4 A', '2 A'], answer: 'D', explanation: 'Total resistance = 10 Ω. I = V/R = 20/10 = 2 A.' },
      { q: 'A bulb is rated 220 V, 100 W. What is its resistance when it glows normally?', options: ['22000 Ω', '484 Ω', '2.2 Ω', '242 Ω'], answer: 'B', explanation: 'R = V²/P = (220 × 220)/100 = 484 Ω.' },
      { q: 'A current of 2 A flows through a 10 Ω resistor for 30 s. How much heat is produced?', options: ['1200 J', '600 J', '400 J', '6000 J'], answer: 'A', explanation: 'H = I²Rt = 4 × 10 × 30 = 1200 J.' },
      { q: '1 kilowatt hour is equal to:', options: ['3.6 × 10⁶ J', '3.6 × 10³ J', '3.6 × 10⁵ J', '1000 J'], answer: 'A', explanation: '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.' },
      { q: 'How are an ammeter and a voltmeter connected in a circuit?', options: ['Both in parallel', 'Both in series', 'Ammeter in series, voltmeter in parallel', 'Ammeter in parallel, voltmeter in series'], answer: 'C', explanation: 'The full current must pass through an ammeter. A voltmeter measures the potential difference across two points.' },
      { q: 'A 1500 W heater is used for 2 hours every day. What is the cost for 30 days at ₹6 per unit?', options: ['₹270', '₹90', '₹1080', '₹540'], answer: 'D', explanation: 'Energy = 1.5 kW × 2 h × 30 = 90 units. Cost = 90 × 6 = ₹540.' },
    ],
  },
  {
    id: 'science-magnetic-effects-of-electric-current-1',
    title: 'Magnetic Effects of Electric Current · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Magnetic Effects of Electric Current',
    minutes: 10,
    added: '2026-12-29',
    description: 'Field lines, solenoid, force on a conductor and domestic circuits.',
    questions: [
      { q: 'Outside a bar magnet, the magnetic field lines go from:', options: ['south pole to north pole', 'the centre to both poles', 'north pole to south pole', 'both poles to the centre'], answer: 'C', explanation: 'Outside the magnet they go from north to south. Inside it they go from south to north, so they are closed curves.' },
      { q: 'The magnetic field is stronger where the field lines are:', options: ['closer together', 'farther apart', 'straight and widely spaced', 'crossing each other'], answer: 'A', explanation: 'The closeness of the lines shows the strength of the field. Field lines never cross each other.' },
      { q: 'Which rule gives the direction of the magnetic field around a straight current-carrying wire?', options: ['Ohm’s law', 'Joule’s law', 'Fleming’s left-hand rule', 'Right-hand thumb rule'], answer: 'D', explanation: 'If the right thumb points along the current, the curled fingers show the direction of the field.' },
      { q: 'In Fleming’s left-hand rule, the thumb shows the direction of the:', options: ['force on the conductor', 'magnetic field', 'current', 'potential difference'], answer: 'A', explanation: 'The first finger shows the field, the second finger the current and the thumb the force or motion.' },
      { q: 'The force on a current-carrying conductor in a magnetic field is greatest when the angle between the current and the field is:', options: ['0°', '90°', '45°', '180°'], answer: 'B', explanation: 'The force is largest when the current is at right angles to the field, and zero when it is parallel to it.' },
      { q: 'The magnetic field inside a long current-carrying solenoid is:', options: ['strongest only at the middle point', 'uniform (the same at all points)', 'different in direction at every point', 'zero'], answer: 'B', explanation: 'The field lines inside are parallel straight lines, which shows a uniform field.' },
      { q: 'In domestic wiring in India, the earth wire usually has insulation of which colour?', options: ['Red', 'Green', 'White', 'Black'], answer: 'B', explanation: 'The live wire is usually red, the neutral wire black and the earth wire green.' },
      { q: 'What is the frequency of the AC supply in India?', options: ['100 Hz', '60 Hz', '220 Hz', '50 Hz'], answer: 'D', explanation: 'AC in India changes direction every 1/100 second, so its frequency is 50 Hz. 220 is the voltage.' },
      { q: 'A short circuit happens when:', options: ['an appliance is switched off', 'the earth wire is connected to an appliance', 'the live wire and the neutral wire touch directly', 'the fuse wire melts'], answer: 'C', explanation: 'The resistance becomes very small, so the current rises suddenly and the wires can overheat.' },
      { q: 'How should an electric fuse be connected in a domestic circuit?', options: ['In series with the live wire', 'In series with the earth wire', 'In parallel with the appliance', 'In parallel with the live wire'], answer: 'A', explanation: 'In series with the live wire the whole current passes through the fuse, so it melts and cuts the supply if the current is too high.' },
    ],
  },
  {
    id: 'science-our-environment-1',
    title: 'Our Environment · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Our Environment',
    minutes: 10,
    added: '2026-12-29',
    description: 'Food chains, energy flow, ozone layer and waste.',
    questions: [
      { q: 'Plants in a food chain have 10,000 J of energy. How much reaches the secondary consumers?', options: ['1000 J', '10 J', '100 J', '1 J'], answer: 'C', explanation: 'About 10% passes to each next level: 10,000 J → 1000 J (primary consumers) → 100 J (secondary consumers).' },
      { q: 'Which of these is non-biodegradable?', options: ['Plastic bag', 'Vegetable peels', 'Paper', 'Cotton cloth'], answer: 'A', explanation: 'Microorganisms cannot break down plastic, so it stays in the environment for a very long time.' },
      { q: 'Which chemicals are mainly responsible for the damage to the ozone layer?', options: ['Nitrates', 'Phosphates', 'Chlorofluorocarbons (CFCs)', 'Carbonates'], answer: 'C', explanation: 'CFCs, once used widely in refrigerators and fire extinguishers, break down ozone in the upper atmosphere.' },
      { q: 'The ozone layer protects us from which harmful radiation of the sun?', options: ['Visible light', 'Radio waves', 'Infrared rays', 'Ultraviolet rays'], answer: 'D', explanation: 'Ozone absorbs ultraviolet radiation, which can cause skin cancer.' },
      { q: 'In the food chain Grass → Grasshopper → Frog → Snake, the frog is at which trophic level?', options: ['First', 'Second', 'Fourth', 'Third'], answer: 'D', explanation: 'Grass is first, the grasshopper is second and the frog is third.' },
      { q: 'Which organisms act as decomposers in an ecosystem?', options: ['Lions and eagles', 'Deer and rabbits', 'Grass and trees', 'Bacteria and fungi'], answer: 'D', explanation: 'They break down dead remains into simple inorganic substances that go back into the soil.' },
      { q: 'In the food chain Plankton → Small fish → Large fish → Fish-eating bird, which has the highest concentration of a harmful pesticide?', options: ['Fish-eating bird', 'Small fish', 'Large fish', 'Plankton'], answer: 'A', explanation: 'Such chemicals are not broken down and build up at each level. This is biological magnification.' },
      { q: 'Which of these is an artificial ecosystem?', options: ['Forest', 'Crop field', 'Pond', 'Lake'], answer: 'B', explanation: 'A crop field is made and looked after by humans. The others are natural ecosystems.' },
      { q: 'The flow of energy in a food chain is:', options: ['in both directions', 'from consumers to producers', 'in one direction only', 'in a closed cycle'], answer: 'C', explanation: 'Energy passes from producers to consumers and does not come back to the earlier level or to the sun.' },
      { q: 'About how much of the sunlight falling on their leaves do green plants on land convert into food energy?', options: ['50%', '1%', '25%', '10%'], answer: 'B', explanation: 'Green plants in a terrestrial ecosystem capture about 1% of the energy of the sunlight that falls on their leaves.' },
    ],
  },
];

// ---- helpers (used by the page and the tests) ----

export function answerIndex(question) { return LETTERS.indexOf(question.answer); }

export function isNew(test, now = Date.now()) {
  const t = Date.parse(test.added || '');
  return Number.isFinite(t) && now - t >= 0 && now - t < 30 * 86400000;
}

export function validateTest(test) {
  const problems = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(test.id || '')) problems.push('id must be lowercase-with-dashes');
  for (const key of ['title', 'classLevel', 'chapter']) if (!String(test[key] || '').trim()) problems.push(`${key} is missing`);
  if (!TEST_SUBJECTS.includes(test.subject)) problems.push(`subject must be one of ${TEST_SUBJECTS.join(', ')}`);
  if (!Number.isFinite(test.minutes) || test.minutes < 0 || test.minutes > 300) problems.push('minutes must be 0–300');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(test.added || '')) problems.push("added must be 'YYYY-MM-DD'");
  if (!Array.isArray(test.questions) || !test.questions.length) problems.push('questions are missing');
  else test.questions.forEach((q, i) => {
    const n = `question ${i + 1}`;
    if (!String(q.q || '').trim()) problems.push(`${n}: q is missing`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some(o => !String(o).trim())) problems.push(`${n}: needs exactly 4 options`);
    else if (new Set(q.options.map(o => String(o).trim())).size !== 4) problems.push(`${n}: options repeat`);
    if (!LETTERS.includes(q.answer)) problems.push(`${n}: answer must be 'A', 'B', 'C' or 'D'`);
  });
  return problems;
}

export function filterTests(items, { subject = 'all' } = {}) {
  return items.filter(t => subject === 'all' || t.subject === subject);
}

export function uniqueSubjects(items) {
  return TEST_SUBJECTS.filter(s => items.some(t => t.subject === s));
}

// answers: { [questionIndex]: optionIndex }
export function scoreTest(test, answers = {}) {
  let correct = 0, wrong = 0, skipped = 0;
  const review = test.questions.map((q, i) => {
    const raw = answers[i];
    const selected = Number.isInteger(raw) && raw >= 0 && raw < q.options.length ? raw : null;
    const right = answerIndex(q);
    const status = selected === null ? 'skipped' : selected === right ? 'correct' : 'wrong';
    if (status === 'correct') correct++; else if (status === 'wrong') wrong++; else skipped++;
    return { number: i + 1, q: q.q, options: q.options, explanation: q.explanation || '', selected, correctIndex: right, status };
  });
  const total = test.questions.length;
  return { total, correct, wrong, skipped, attempted: correct + wrong, percent: total ? Math.round(correct * 100 / total) : 0, review };
}

export function resultMessage(percent) {
  if (percent >= 90) return 'Outstanding! Topper level. 🏆';
  if (percent >= 75) return 'Great work! Just a few to fix.';
  if (percent >= 50) return 'Good try. Revise the wrong ones and retake.';
  return 'Keep going. Read the explanations, revise the chapter, then try again.';
}
