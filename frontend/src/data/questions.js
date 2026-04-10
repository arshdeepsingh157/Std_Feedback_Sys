export const feedbackCategories = [
  {
    id: 'teacher',
    title: 'Teacher Feedback',
    description: 'Evaluate teaching quality, clarity, and engagement.',
    questions: [
      { id: 't1', text: 'How clearly did the instructor explain core concepts?' },
      { id: 't2', text: 'How effectively did the teacher connect theory to practical examples?' },
      { id: 't3', text: 'How approachable was the instructor for doubts and follow-up questions?' },
      { id: 't4', text: 'How well was the class pace managed for your understanding?' },
      { id: 't5', text: 'How satisfied are you with the overall teaching quality in this course?' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure (Building)',
    description: 'Share your experience with campus facilities and environment.',
    questions: [
      { id: 'i1', text: 'How would you rate classroom cleanliness and maintenance standards?' },
      { id: 'i2', text: 'How adequate are seating, lighting, and ventilation in academic spaces?' },
      { id: 'i3', text: 'How reliable are campus utilities such as power and internet connectivity?' },
      { id: 'i4', text: 'How safe and accessible do you find the campus infrastructure?' },
      { id: 'i5', text: 'How satisfied are you with the overall physical learning environment?' },
    ],
  },
  {
    id: 'labs',
    title: 'Labs',
    description: 'Rate the lab quality, equipment, and support for practical sessions.',
    questions: [
      { id: 'l1', text: 'How updated and relevant are the lab systems/equipment for your curriculum?' },
      { id: 'l2', text: 'How often are required tools and software available during lab sessions?' },
      { id: 'l3', text: 'How supportive is the lab staff during practical assignments?' },
      { id: 'l4', text: 'How well do lab sessions reinforce your classroom learning?' },
      { id: 'l5', text: 'How satisfied are you with your overall hands-on lab experience?' },
    ],
  },
  {
    id: 'course',
    title: 'Course / Subject Feedback',
    description: 'Assess relevance, structure, and depth of the course content.',
    questions: [
      { id: 'c1', text: 'How relevant is the course content to current industry practices?' },
      { id: 'c2', text: 'How balanced is the curriculum between fundamentals and advanced topics?' },
      { id: 'c3', text: 'How manageable is the workload and assessment structure?' },
      { id: 'c4', text: 'How effective are learning resources (notes, LMS materials, references)?' },
      { id: 'c5', text: 'How valuable has this subject been for your academic growth?' },
    ],
  },
  {
    id: 'experience',
    title: 'Student Experience',
    description: 'Reflect on your overall journey, support systems, and student life.',
    questions: [
      { id: 's1', text: 'How would you rate the responsiveness of academic support services?' },
      { id: 's2', text: 'How inclusive and collaborative is the campus culture?' },
      { id: 's3', text: 'How effectively does the institution support extracurricular growth?' },
      { id: 's4', text: 'How confident do you feel about your personal and professional development?' },
      { id: 's5', text: 'How satisfied are you with your end-to-end student experience?' },
    ],
  },
]

export const alumniQuestions = [
  {
    id: 'a1',
    label: 'Experience after graduation',
    text: 'How well did your education prepare you for your post-graduation journey?',
  },
  {
    id: 'a2',
    label: 'Placement support',
    text: 'How would you rate the institution\'s placement and career support services?',
  },
  {
    id: 'a3',
    label: 'Industry relevance',
    text: 'How relevant was your course content to real-world industry expectations?',
  },
]

export const ratingScale = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
}

export const courses = ['B.Tech CSE', 'BBA', 'MBA', 'B.Com', 'BCA']

export const teachers = ['Dr. Mehta', 'Prof. Iyer', 'Dr. Das', 'Prof. Nair', 'Dr. Singh']

export const infrastructureAspects = [
  'Classrooms',
  'Library',
  'Wi-Fi',
  'Auditorium',
  'Campus Safety',
]
