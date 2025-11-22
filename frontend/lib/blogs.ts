export interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  author: string
  authorImage: string
  category: string
  date: string
  readTime: number
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Web Development: AI-Powered Tools",
    excerpt:
      "Explore how artificial intelligence is transforming the way we build web applications and improving developer productivity.",
    content: `Web development is undergoing a significant transformation with the integration of AI-powered tools. From code generation to automated testing, AI is revolutionizing how developers work.

## The Rise of AI Assistants

AI assistants are becoming essential tools in modern development workflows. They help developers write better code faster, catch bugs early, and optimize performance.

## Key Benefits

1. **Increased Productivity**: AI tools can generate boilerplate code and handle repetitive tasks
2. **Better Code Quality**: Automated code review and suggestions improve overall quality
3. **Faster Development**: Developers can focus on complex problems while AI handles routine tasks

## The Future Ahead

As AI continues to evolve, we can expect even more sophisticated tools that understand context and provide intelligent suggestions. The future of web development is collaborative, with humans and AI working together to create better applications.`,
    image: "/ai-web-development.jpg",
    author: "Sarah Johnson",
    authorImage: "/professional-woman-diverse.png",
    category: "Technology",
    date: "2025-10-20",
    readTime: 8,
    tags: ["AI", "Web Development", "Future"],
  },
  {
    id: "2",
    title: "Building Scalable Applications with Next.js",
    excerpt:
      "Learn best practices for building scalable and performant applications using Next.js and modern web technologies.",
    content: `Next.js has become the go-to framework for building modern web applications. Its powerful features and excellent developer experience make it ideal for projects of all sizes.

## Why Next.js?

Next.js provides a comprehensive solution for building web applications with built-in optimization, routing, and deployment capabilities.

## Performance Optimization

- Image optimization with next/image
- Automatic code splitting
- Server-side rendering for better SEO
- Static generation for fast page loads

## Scaling Your Application

As your application grows, Next.js provides the tools you need to scale efficiently. From database optimization to caching strategies, we'll explore how to build applications that can handle millions of users.`,
    image: "/nextjs-development.png",
    author: "Michael Chen",
    authorImage: "/professional-man.jpg",
    category: "Development",
    date: "2025-10-15",
    readTime: 10,
    tags: ["Next.js", "Performance", "Scalability"],
  },
  {
    id: "3",
    title: "Design Systems: Creating Consistency Across Products",
    excerpt:
      "Discover how to build and maintain design systems that ensure consistency and improve collaboration between designers and developers.",
    content: `A well-designed design system is the foundation of any successful product. It ensures consistency, improves collaboration, and accelerates development.

## What is a Design System?

A design system is a collection of reusable components, patterns, and guidelines that help teams build products consistently and efficiently.

## Key Components

1. **Component Library**: Reusable UI components
2. **Design Tokens**: Consistent values for colors, typography, spacing
3. **Documentation**: Clear guidelines and usage examples
4. **Tooling**: Automation and integration with development workflows

## Building Your Design System

Start small with core components and gradually expand. Involve both designers and developers in the process to ensure the system is practical and maintainable.`,
    image: "/design-system-abstract.png",
    author: "Emma Wilson",
    authorImage: "/professional-designer.png",
    category: "Design",
    date: "2025-10-10",
    readTime: 7,
    tags: ["Design", "Systems", "Consistency"],
  },
  {
    id: "4",
    title: "Mastering TypeScript: Advanced Patterns and Techniques",
    excerpt: "Deep dive into advanced TypeScript patterns that will help you write more robust and maintainable code.",
    content: `TypeScript has become essential for building large-scale applications. Let's explore advanced patterns that will take your TypeScript skills to the next level.

## Advanced Type System

TypeScript's type system is incredibly powerful. Understanding generics, conditional types, and mapped types will help you write more flexible code.

## Design Patterns

- Factory Pattern
- Observer Pattern
- Singleton Pattern
- Strategy Pattern

## Real-World Applications

We'll look at how these patterns are used in popular libraries and frameworks, and how you can apply them to your own projects.`,
    image: "/typescript-code.png",
    author: "David Martinez",
    authorImage: "/professional-developer.png",
    category: "Technology",
    date: "2025-10-05",
    readTime: 12,
    tags: ["TypeScript", "Patterns", "Advanced"],
  },
  {
    id: "5",
    title: "User Experience Best Practices for Modern Web Apps",
    excerpt:
      "Learn the principles and practices that make web applications intuitive, accessible, and enjoyable to use.",
    content: `Great user experience is the difference between a successful product and one that users abandon. Let's explore the best practices that create exceptional UX.

## Core Principles

1. **Simplicity**: Remove unnecessary complexity
2. **Consistency**: Maintain predictable patterns
3. **Feedback**: Provide clear feedback for user actions
4. **Accessibility**: Design for everyone

## Practical Implementation

- Responsive design for all devices
- Fast loading times
- Clear navigation
- Intuitive interactions

## Measuring Success

Use analytics and user feedback to continuously improve your application's UX.`,
    image: "/user-experience-design.png",
    author: "Lisa Anderson",
    authorImage: "/professional-woman-diverse.png",
    category: "UX/UI",
    date: "2025-09-30",
    readTime: 9,
    tags: ["UX", "Design", "Best Practices"],
  },
  {
    id: "6",
    title: "Cloud Deployment Strategies for Modern Applications",
    excerpt:
      "Explore different cloud deployment strategies and learn how to choose the right one for your application.",
    content: `Cloud deployment has become the standard for modern applications. Understanding different strategies will help you make informed decisions.

## Deployment Options

- Serverless Functions
- Container Orchestration
- Virtual Machines
- Managed Services

## Choosing the Right Strategy

Consider factors like scalability, cost, maintenance, and performance when choosing a deployment strategy.

## Best Practices

- Automate your deployment pipeline
- Use infrastructure as code
- Monitor and log everything
- Plan for disaster recovery`,
    image: "/cloud-deployment.png",
    author: "James Wilson",
    authorImage: "/professional-man.jpg",
    category: "DevOps",
    date: "2025-09-25",
    readTime: 11,
    tags: ["Cloud", "DevOps", "Deployment"],
  },
]

export function getBlogPost(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id)
}

export function getBlogPosts(category?: string): BlogPost[] {
  if (!category) return blogPosts
  return blogPosts.filter((post) => post.category === category)
}

export function getCategories(): string[] {
  return Array.from(new Set(blogPosts.map((post) => post.category)))
}
