
const employees = [
  {
    id: 1,
    firstName: "Ahmed",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        title: "Prepare Sales Report",
        description: "Compile the weekly sales numbers and format into PDF.",
        date: "2025-01-20",
        category: "Reporting",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Client Email Follow-up",
        description: "Send follow-up emails to all pending clients.",
        date: "2025-01-18",
        category: "Communication",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Team Meeting Preparation",
        description: "Prepare presentation slides for Monday meeting.",
        date: "2025-01-22",
        category: "Management",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Update CRM Data",
        description: "Add new client entries and update existing records.",
        date: "2025-01-16",
        category: "Data Entry",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Product Feedback Review",
        description: "Analyze user feedback from the last release.",
        date: "2025-01-15",
        category: "Analysis",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Inventory Check",
        description: "Verify stock levels for next week's shipment.",
        date: "2025-01-23",
        category: "Operations",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix Documentation Errors",
        description: "Correct mistakes in the internal documentation.",
        date: "2025-01-14",
        category: "Documentation",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Design Task Cards UI",
        description: "Create UI components for the task dashboard.",
        date: "2025-01-19",
        category: "Design",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCount: 8,
    activeCount: 3,
    newTaskCount: 2,
    completedCount: 2,
    failedCount: 1
  },

  {
    id: 2,
    firstName: "Hamza",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        title: "Bug Fixing",
        description: "Resolve issues reported in the last QA round.",
        date: "2025-01-18",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "API Documentation",
        description: "Write documentation for new API endpoints.",
        date: "2025-01-17",
        category: "Documentation",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Dashboard UI Update",
        description: "Improve the user interface of the admin dashboard.",
        date: "2025-01-20",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Deploy Test Build",
        description: "Deploy the latest build to staging server.",
        date: "2025-01-14",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Refactor Code",
        description: "Improve code structure for scalability.",
        date: "2025-01-13",
        category: "Development",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Create Unit Tests",
        description: "Add missing test coverage for components.",
        date: "2025-01-23",
        category: "Testing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Fix UI Alignment",
        description: "Correct alignment issues in mobile view.",
        date: "2025-01-15",
        category: "Frontend",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Review PRs",
        description: "Review pull requests submitted by team members.",
        date: "2025-01-19",
        category: "Management",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCount: 8,
    activeCount: 3,
    newTaskCount: 2,
    completedCount: 2,
    failedCount: 1
  },

  {
    id: 3,
    firstName: "Ali",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        title: "Social Media Post",
        description: "Prepare and schedule Instagram content.",
        date: "2025-01-18",
        category: "Marketing",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Ad Campaign Setup",
        description: "Set up new Facebook ad campaign.",
        date: "2025-01-16",
        category: "Advertising",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Design Banners",
        description: "Create banner graphics for homepage.",
        date: "2025-01-22",
        category: "Design",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Keyword Research",
        description: "Analyze top keywords for SEO ranking.",
        date: "2025-01-13",
        category: "SEO",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Content Calendar",
        description: "Create plan for next 30 days of posts.",
        date: "2025-01-14",
        category: "Marketing",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Video Editing",
        description: "Edit product demo video.",
        date: "2025-01-23",
        category: "Media",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Review Analytics",
        description: "Check analytics for last week’s campaign.",
        date: "2025-01-17",
        category: "Analysis",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Blog Drafting",
        description: "Write a draft for this week's blog post.",
        date: "2025-01-19",
        category: "Content",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCount: 8,
    activeCount: 3,
    newTaskCount: 2,
    completedCount: 2,
    failedCount: 1
  },

  {
    id: 4,
    firstName: "Usman",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        title: "Database Backup",
        description: "Backup production database.",
        date: "2025-01-18",
        category: "DevOps",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Server Monitoring",
        description: "Check server performance metrics.",
        date: "2025-01-17",
        category: "Monitoring",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Security Patch",
        description: "Apply the latest security patches.",
        date: "2025-01-22",
        category: "Security",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Optimize Queries",
        description: "Improve performance of slow SQL queries.",
        date: "2025-01-13",
        category: "Database",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Fix Server Logs",
        description: "Resolve issues with log duplication.",
        date: "2025-01-14",
        category: "Backend",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Check Firewall Rules",
        description: "Review firewall configuration for updates.",
        date: "2025-01-23",
        category: "Security",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Container Cleanup",
        description: "Remove unused Docker containers.",
        date: "2025-01-15",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Network Latency Check",
        description: "Investigate latency issues in VPN connection.",
        date: "2025-01-19",
        category: "Networking",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCount: 8,
    activeCount: 3,
    newTaskCount: 2,
    completedCount: 2,
    failedCount: 1
  },

  {
    id: 5,
    firstName: "Bilal",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        title: "Customer Support Tickets",
        description: "Reply to pending support queries.",
        date: "2025-01-18",
        category: "Support",
        active: true,
        newTask: false,
       completed: false,
        failed: false
      },
      {
        title: "Issue Escalation Report",
        description: "Prepare report for escalated issues.",
        date: "2025-01-16",
        category: "Support",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Live Chat Support",
        description: "Handle live chat queries for 2 hours.",
        date: "2025-01-22",
        category: "Support",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Ticket Review",
        description: "Review closed tickets for quality assurance.",
        date: "2025-01-13",
        category: "QA",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Missed Call Follow-ups",
        description: "Call back customers who left missed calls.",
        date: "2025-01-14",
        category: "Communication",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      },
      {
        title: "Help Center Update",
        description: "Update FAQs for new product changes.",
        date: "2025-01-23",
        category: "Documentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Customer Survey",
        description: "Send out satisfaction survey to users.",
        date: "2025-01-17",
        category: "Research",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Email Template Fix",
        description: "Fix formatting issues in auto-reply email.",
        date: "2025-01-19",
        category: "Communication",
        active: false,
        newTask: true,
        completed: false,
        failed: false
      }
    ],
    taskCount: 8,
    activeCount: 3,
    newTaskCount: 2,
    completedCount: 2,
    failedCount: 1
  }
];




const admin = [{
    "id": 1,
    "email": "admin@example.com",
    "password": "123"

}
];

export const setLocalStorage = () => {
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))
  
}
export const getLocalStorage= () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
    return {employees,admin}
  
}


