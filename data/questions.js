window.CLOUDQUEST_BANK = {
  "title": "CloudQuest question banks",
  "exam": "CLF-C02",
  "version": "2.0",
  "sourceGuide": "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/",
  "notes": "Original educational content. New questions are drafts requiring independent technical/editorial review. Practice bank has 60 distinct objectives with paired recall and application questions. Mock score is raw percent, not an official scaled certification result.",
  "questions": [
    {
      "id": "CQ-001",
      "domain": 1,
      "objective": "1.1",
      "topic": "Elasticity",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which characteristic of cloud computing allows resources to automatically expand or contract in response to demand?",
      "options": [
        {
          "id": "A",
          "text": "Elasticity"
        },
        {
          "id": "B",
          "text": "Physical isolation"
        },
        {
          "id": "C",
          "text": "Data sovereignty"
        },
        {
          "id": "D",
          "text": "Manual provisioning"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Elasticity means adjusting provisioned resources as demand changes. Scalability is the broader ability to handle growth.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-002",
      "domain": 1,
      "objective": "1.1",
      "topic": "Capital vs operating expense",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A startup wants to avoid buying servers before it knows how many customers it will have. Which cloud benefit best addresses this goal?",
      "options": [
        {
          "id": "A",
          "text": "Purchase reserved hardware upfront"
        },
        {
          "id": "B",
          "text": "Trade upfront capital expense for variable expense"
        },
        {
          "id": "C",
          "text": "Operate a private data center"
        },
        {
          "id": "D",
          "text": "Predict exact capacity five years ahead"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "AWS lets customers consume resources on demand rather than purchasing all infrastructure upfront.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-003",
      "domain": 1,
      "objective": "1.1",
      "topic": "Economies of scale",
      "difficulty": "beginner",
      "type": "single",
      "question": "Why can AWS offer lower variable costs than many organizations achieve independently?",
      "options": [
        {
          "id": "A",
          "text": "It eliminates all network fees"
        },
        {
          "id": "B",
          "text": "It guarantees free computing"
        },
        {
          "id": "C",
          "text": "It benefits from economies of scale"
        },
        {
          "id": "D",
          "text": "It requires customers to own their servers"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Large-scale purchasing and operations can reduce per-unit costs.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-004",
      "domain": 1,
      "objective": "1.2",
      "topic": "Design principles",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team distributes application traffic across multiple healthy instances to avoid reliance on one server. Which cloud design principle does this illustrate?",
      "options": [
        {
          "id": "A",
          "text": "Create single points of failure"
        },
        {
          "id": "B",
          "text": "Design for failure and high availability"
        },
        {
          "id": "C",
          "text": "Increase manual intervention"
        },
        {
          "id": "D",
          "text": "Use only one Availability Zone"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Designing for failure means anticipating component outages and building systems that continue operating.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-005",
      "domain": 1,
      "objective": "1.2",
      "topic": "AWS Well-Architected",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS framework helps teams evaluate cloud architectures against established best practices?",
      "options": [
        {
          "id": "A",
          "text": "AWS Well-Architected Framework"
        },
        {
          "id": "B",
          "text": "AWS Service Catalog only"
        },
        {
          "id": "C",
          "text": "AWS Snow Family"
        },
        {
          "id": "D",
          "text": "Amazon Route 53"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Well-Architected provides architectural guidance through pillars including security, reliability, and cost optimization.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-006",
      "domain": 1,
      "objective": "1.2",
      "topic": "Loose coupling",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which design approach reduces the chance that failure of one application component will immediately stop another?",
      "options": [
        {
          "id": "A",
          "text": "Hard-coded direct dependencies"
        },
        {
          "id": "B",
          "text": "Tightly coupled synchronous calls everywhere"
        },
        {
          "id": "C",
          "text": "Loosely coupled components with queues"
        },
        {
          "id": "D",
          "text": "A single large server"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Loosely coupled components can communicate asynchronously, limiting cascading failures.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-007",
      "domain": 1,
      "objective": "1.3",
      "topic": "Migration",
      "difficulty": "beginner",
      "type": "single",
      "question": "A business moves an application to AWS with minimal changes to its architecture. What migration strategy is this?",
      "options": [
        {
          "id": "A",
          "text": "Retire"
        },
        {
          "id": "B",
          "text": "Rehost"
        },
        {
          "id": "C",
          "text": "Repurchase"
        },
        {
          "id": "D",
          "text": "Refactor"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Rehosting, often called lift-and-shift, moves workloads with little or no redesign.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-008",
      "domain": 1,
      "objective": "1.3",
      "topic": "Database migration",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants to migrate its existing relational database to an AWS database service while minimizing downtime. Which AWS service is designed to help with the database migration?",
      "options": [
        {
          "id": "A",
          "text": "AWS Database Migration Service (AWS DMS)"
        },
        {
          "id": "B",
          "text": "Amazon Polly"
        },
        {
          "id": "C",
          "text": "Amazon CloudFront"
        },
        {
          "id": "D",
          "text": "AWS Shield"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Database Migration Service (AWS DMS) helps migrate databases to AWS and supports ongoing replication for many migration scenarios. It is designed to help minimize downtime, subject to source/target compatibility and migration design.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-009",
      "domain": 1,
      "objective": "1.4",
      "topic": "Cloud economics",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A seasonal retailer needs extra capacity during holiday shopping but very little afterward. Which financial advantage of AWS is most relevant?",
      "options": [
        {
          "id": "A",
          "text": "Pay for permanently idle servers"
        },
        {
          "id": "B",
          "text": "Match resource consumption and cost to demand"
        },
        {
          "id": "C",
          "text": "Purchase physical racks each season"
        },
        {
          "id": "D",
          "text": "Require equal usage each month"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Variable, on-demand consumption helps avoid paying for fixed capacity year-round.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-010",
      "domain": 1,
      "objective": "1.4",
      "topic": "Right sizing",
      "difficulty": "advanced",
      "type": "single",
      "question": "A company regularly uses only 8% of the CPU capacity of its EC2 instances. What is a sensible first cost-optimization action?",
      "options": [
        {
          "id": "A",
          "text": "Increase all instance sizes"
        },
        {
          "id": "B",
          "text": "Evaluate rightsizing after examining utilization and workload requirements"
        },
        {
          "id": "C",
          "text": "Disable monitoring"
        },
        {
          "id": "D",
          "text": "Move every workload to dedicated hosts"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Rightsizing evaluates workload performance and usage metrics to select appropriately sized resources without compromising requirements.",
      "points": 150,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-011",
      "domain": 2,
      "objective": "2.1",
      "topic": "Shared responsibility",
      "difficulty": "beginner",
      "type": "single",
      "question": "Who is responsible for physical security of AWS data centers?",
      "options": [
        {
          "id": "A",
          "text": "Customer"
        },
        {
          "id": "B",
          "text": "AWS"
        },
        {
          "id": "C",
          "text": "AWS Marketplace sellers"
        },
        {
          "id": "D",
          "text": "Customer internet provider"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "AWS manages security of the cloud, including the physical facilities and infrastructure.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-012",
      "domain": 2,
      "objective": "2.1",
      "topic": "Shared responsibility EC2",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Who is generally responsible for patching the guest operating system of an Amazon EC2 instance?",
      "options": [
        {
          "id": "A",
          "text": "AWS only"
        },
        {
          "id": "B",
          "text": "The customer"
        },
        {
          "id": "C",
          "text": "The AWS certification team"
        },
        {
          "id": "D",
          "text": "The internet service provider"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "For EC2, customers manage guest OS updates and application configuration; AWS manages underlying infrastructure.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-013",
      "domain": 2,
      "objective": "2.1",
      "topic": "Shared responsibility S3",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Who is responsible for configuring access permissions on an Amazon S3 bucket?",
      "options": [
        {
          "id": "A",
          "text": "AWS, for every bucket"
        },
        {
          "id": "B",
          "text": "The customer"
        },
        {
          "id": "C",
          "text": "Amazon Route 53"
        },
        {
          "id": "D",
          "text": "AWS Support"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Customers manage their data and S3 permissions, while AWS manages the underlying service infrastructure.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-014",
      "domain": 2,
      "objective": "2.2",
      "topic": "Encryption",
      "difficulty": "beginner",
      "type": "single",
      "question": "What does encryption at rest protect?",
      "options": [
        {
          "id": "A",
          "text": "Data while stored on a disk or other storage medium"
        },
        {
          "id": "B",
          "text": "Only packets in transit"
        },
        {
          "id": "C",
          "text": "Only DNS records"
        },
        {
          "id": "D",
          "text": "Only user passwords during login"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Encryption at rest protects stored data. Encryption in transit protects data moving across networks.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-015",
      "domain": 2,
      "objective": "2.2",
      "topic": "Audit logs",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A security team needs a history of AWS API actions and account activity. Which service should it use?",
      "options": [
        {
          "id": "A",
          "text": "Amazon CloudTrail"
        },
        {
          "id": "B",
          "text": "Amazon CloudFront"
        },
        {
          "id": "C",
          "text": "Amazon EFS"
        },
        {
          "id": "D",
          "text": "Amazon Route 53"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "CloudTrail records management activity and supported events to help with auditing and investigation.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-016",
      "domain": 2,
      "objective": "2.2",
      "topic": "Compliance",
      "difficulty": "beginner",
      "type": "single",
      "question": "Where can a customer access AWS compliance reports and select agreements?",
      "options": [
        {
          "id": "A",
          "text": "AWS Artifact"
        },
        {
          "id": "B",
          "text": "AWS Lambda"
        },
        {
          "id": "C",
          "text": "Amazon DynamoDB"
        },
        {
          "id": "D",
          "text": "Amazon SQS"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Artifact provides on-demand access to AWS compliance documentation and agreements.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-017",
      "domain": 2,
      "objective": "2.3",
      "topic": "IAM least privilege",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which IAM security principle grants users only the permissions needed to do their jobs?",
      "options": [
        {
          "id": "A",
          "text": "Maximum privilege"
        },
        {
          "id": "B",
          "text": "Least privilege"
        },
        {
          "id": "C",
          "text": "Public access by default"
        },
        {
          "id": "D",
          "text": "Shared root credentials"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Least privilege minimizes unnecessary permissions and reduces security exposure.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-018",
      "domain": 2,
      "objective": "2.3",
      "topic": "MFA",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which practice adds an authentication factor beyond a password?",
      "options": [
        {
          "id": "A",
          "text": "Multi-factor authentication"
        },
        {
          "id": "B",
          "text": "Public S3 buckets"
        },
        {
          "id": "C",
          "text": "Hardcoded access keys"
        },
        {
          "id": "D",
          "text": "Disabling audit logs"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "MFA requires an additional authentication factor and strengthens account security.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-019",
      "domain": 2,
      "objective": "2.3",
      "topic": "IAM roles",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An EC2 application needs temporary access to an S3 bucket without embedding long-term access keys. What should the company use?",
      "options": [
        {
          "id": "A",
          "text": "An IAM role associated with the instance"
        },
        {
          "id": "B",
          "text": "The root account password in source code"
        },
        {
          "id": "C",
          "text": "A public S3 bucket"
        },
        {
          "id": "D",
          "text": "An unrestricted access key in a config file"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "IAM roles can supply temporary credentials to workloads without storing static credentials in application code.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-020",
      "domain": 2,
      "objective": "2.3",
      "topic": "Root user",
      "difficulty": "intermediate",
      "type": "single",
      "question": "What is an AWS account root-user security best practice?",
      "options": [
        {
          "id": "A",
          "text": "Use the root user for daily administration"
        },
        {
          "id": "B",
          "text": "Share its password with developers"
        },
        {
          "id": "C",
          "text": "Protect it with MFA and avoid routine use"
        },
        {
          "id": "D",
          "text": "Create access keys for every application"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "The root user has broad privileges and should be strongly protected and used only when necessary.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-021",
      "domain": 2,
      "objective": "2.4",
      "topic": "DDoS protection",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS service offers managed protection against distributed denial-of-service attacks?",
      "options": [
        {
          "id": "A",
          "text": "AWS Shield"
        },
        {
          "id": "B",
          "text": "Amazon EBS"
        },
        {
          "id": "C",
          "text": "Amazon Athena"
        },
        {
          "id": "D",
          "text": "AWS Glue"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Shield helps protect applications against DDoS attacks.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-022",
      "domain": 2,
      "objective": "2.4",
      "topic": "Web application firewall",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A public web app needs rules to block suspicious HTTP requests such as common injection patterns. Which service fits best?",
      "options": [
        {
          "id": "A",
          "text": "AWS WAF"
        },
        {
          "id": "B",
          "text": "AWS Snowball"
        },
        {
          "id": "C",
          "text": "Amazon EFS"
        },
        {
          "id": "D",
          "text": "Amazon Redshift"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS WAF filters HTTP(S) requests with web access control rules.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-023",
      "domain": 3,
      "objective": "3.1",
      "topic": "Management methods",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS service lets developers define and provision infrastructure using templates?",
      "options": [
        {
          "id": "A",
          "text": "AWS CloudFormation"
        },
        {
          "id": "B",
          "text": "Amazon Polly"
        },
        {
          "id": "C",
          "text": "Amazon Rekognition"
        },
        {
          "id": "D",
          "text": "Amazon Macie"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "CloudFormation manages AWS resources as infrastructure as code through templates.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-024",
      "domain": 3,
      "objective": "3.2",
      "topic": "Regions and Availability Zones",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which statement correctly describes an AWS Availability Zone?",
      "options": [
        {
          "id": "A",
          "text": "It is always a separate country"
        },
        {
          "id": "B",
          "text": "It is one or more discrete data centers within an AWS Region"
        },
        {
          "id": "C",
          "text": "It is an edge cache for every customer"
        },
        {
          "id": "D",
          "text": "It is another name for an AWS account"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "An Availability Zone consists of one or more physically separate data centers within a Region, with independent infrastructure.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-025",
      "domain": 3,
      "objective": "3.2",
      "topic": "Edge locations",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A media company wants to serve cached content to viewers from locations closer to them worldwide. Which AWS service is appropriate?",
      "options": [
        {
          "id": "A",
          "text": "Amazon CloudFront"
        },
        {
          "id": "B",
          "text": "Amazon RDS"
        },
        {
          "id": "C",
          "text": "AWS IAM"
        },
        {
          "id": "D",
          "text": "Amazon EBS"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "CloudFront is a content delivery network that uses a global network of edge locations.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-026",
      "domain": 3,
      "objective": "3.3",
      "topic": "EC2",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS service provides virtual servers that customers can configure and manage?",
      "options": [
        {
          "id": "A",
          "text": "Amazon EC2"
        },
        {
          "id": "B",
          "text": "Amazon S3"
        },
        {
          "id": "C",
          "text": "Amazon SNS"
        },
        {
          "id": "D",
          "text": "AWS Artifact"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Amazon EC2 provides resizable compute capacity in the form of instances.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-027",
      "domain": 3,
      "objective": "3.3",
      "topic": "Serverless compute",
      "difficulty": "beginner",
      "type": "single",
      "question": "A team wants to execute event-driven code without managing servers. Which service is best suited?",
      "options": [
        {
          "id": "A",
          "text": "AWS Lambda"
        },
        {
          "id": "B",
          "text": "Amazon EBS"
        },
        {
          "id": "C",
          "text": "AWS Direct Connect"
        },
        {
          "id": "D",
          "text": "Amazon Route 53"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Lambda runs code in response to events while AWS manages the underlying compute infrastructure.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-028",
      "domain": 3,
      "objective": "3.3",
      "topic": "Containers",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants to run containers without managing the underlying EC2 instances. Which AWS compute option is appropriate?",
      "options": [
        {
          "id": "A",
          "text": "AWS Fargate"
        },
        {
          "id": "B",
          "text": "Amazon S3 Glacier Deep Archive"
        },
        {
          "id": "C",
          "text": "Amazon Route 53"
        },
        {
          "id": "D",
          "text": "AWS Artifact"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Fargate provides serverless compute for supported container orchestrators, including ECS and EKS.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-029",
      "domain": 3,
      "objective": "3.4",
      "topic": "Relational database",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS service simplifies setup, operation, and scaling of relational databases?",
      "options": [
        {
          "id": "A",
          "text": "Amazon RDS"
        },
        {
          "id": "B",
          "text": "Amazon SQS"
        },
        {
          "id": "C",
          "text": "Amazon CloudFront"
        },
        {
          "id": "D",
          "text": "AWS WAF"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Amazon RDS is a managed relational database service.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-030",
      "domain": 3,
      "objective": "3.4",
      "topic": "NoSQL database",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An application needs a fully managed key-value database with low-latency access. Which service is the best match?",
      "options": [
        {
          "id": "A",
          "text": "Amazon DynamoDB"
        },
        {
          "id": "B",
          "text": "Amazon EBS"
        },
        {
          "id": "C",
          "text": "Amazon Route 53"
        },
        {
          "id": "D",
          "text": "Amazon CloudWatch"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "DynamoDB is a fully managed NoSQL database that supports key-value and document data models.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-031",
      "domain": 3,
      "objective": "3.5",
      "topic": "VPC",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS service lets customers define a logically isolated virtual network?",
      "options": [
        {
          "id": "A",
          "text": "Amazon VPC"
        },
        {
          "id": "B",
          "text": "AWS Budgets"
        },
        {
          "id": "C",
          "text": "Amazon Polly"
        },
        {
          "id": "D",
          "text": "Amazon Athena"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Amazon VPC provides a configurable virtual network for AWS resources.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-032",
      "domain": 3,
      "objective": "3.5",
      "topic": "NAT Gateway",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Instances in a private subnet need outbound internet access to download updates without accepting unsolicited inbound internet connections. Which component commonly meets this requirement?",
      "options": [
        {
          "id": "A",
          "text": "NAT gateway in a public subnet with suitable routing"
        },
        {
          "id": "B",
          "text": "Internet gateway attached directly to the private instance"
        },
        {
          "id": "C",
          "text": "Public IP on every private instance"
        },
        {
          "id": "D",
          "text": "An S3 bucket policy"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A public NAT gateway allows outbound IPv4 internet connectivity for private subnet resources when the VPC has proper routes and an internet gateway.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-033",
      "domain": 3,
      "objective": "3.6",
      "topic": "Object storage",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which AWS service is primarily designed for storing objects such as images, backups, and documents?",
      "options": [
        {
          "id": "A",
          "text": "Amazon S3"
        },
        {
          "id": "B",
          "text": "Amazon EC2"
        },
        {
          "id": "C",
          "text": "Amazon RDS"
        },
        {
          "id": "D",
          "text": "AWS Lambda"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "S3 is an object storage service supporting many data storage and retrieval use cases.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-034",
      "domain": 3,
      "objective": "3.6",
      "topic": "Shared file system",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Multiple Linux EC2 instances require concurrent access to the same managed elastic file system. Which service best matches?",
      "options": [
        {
          "id": "A",
          "text": "Amazon EFS"
        },
        {
          "id": "B",
          "text": "Amazon EBS volume attached separately to each instance"
        },
        {
          "id": "C",
          "text": "Amazon Route 53"
        },
        {
          "id": "D",
          "text": "AWS IAM"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "EFS provides managed elastic file storage and supports concurrent access from multiple compute resources.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-035",
      "domain": 3,
      "objective": "3.7",
      "topic": "Analytics",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants to run SQL queries directly against data stored in Amazon S3 without provisioning query servers. Which service is most appropriate?",
      "options": [
        {
          "id": "A",
          "text": "Amazon Athena"
        },
        {
          "id": "B",
          "text": "Amazon CloudFront"
        },
        {
          "id": "C",
          "text": "AWS Shield"
        },
        {
          "id": "D",
          "text": "AWS IAM Identity Center"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Athena is a serverless query service that analyzes data, including data in S3, using SQL.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-036",
      "domain": 3,
      "objective": "3.8",
      "topic": "Messaging",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An application must buffer messages between order submission and processing services. Which AWS service should it use?",
      "options": [
        {
          "id": "A",
          "text": "Amazon SQS"
        },
        {
          "id": "B",
          "text": "Amazon CloudFront"
        },
        {
          "id": "C",
          "text": "Amazon Route 53"
        },
        {
          "id": "D",
          "text": "Amazon EBS"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "SQS provides managed queues that decouple applications and buffer work for asynchronous processing.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-037",
      "domain": 4,
      "objective": "4.1",
      "topic": "Spot pricing",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A batch processing job can tolerate interruptions and needs low-cost EC2 capacity. Which purchasing option is most suitable?",
      "options": [
        {
          "id": "A",
          "text": "Spot Instances"
        },
        {
          "id": "B",
          "text": "Dedicated Hosts for every task"
        },
        {
          "id": "C",
          "text": "Only On-Demand Instances"
        },
        {
          "id": "D",
          "text": "Provisioned IOPS storage"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "EC2 Spot Instances use spare capacity at discounted prices but can be interrupted, making them suitable for flexible workloads.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-038",
      "domain": 4,
      "objective": "4.1",
      "topic": "On-Demand pricing",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which EC2 pricing model is generally suitable for short-term workloads without long-term usage commitments?",
      "options": [
        {
          "id": "A",
          "text": "On-Demand Instances"
        },
        {
          "id": "B",
          "text": "A three-year commitment in every case"
        },
        {
          "id": "C",
          "text": "Dedicated physical data centers purchased by the customer"
        },
        {
          "id": "D",
          "text": "Paying for unused servers permanently"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "On-Demand lets customers pay for compute usage without long-term instance commitments.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-039",
      "domain": 4,
      "objective": "4.2",
      "topic": "Budgets",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team wants an alert when projected monthly AWS spending exceeds a specified threshold. Which service should it configure?",
      "options": [
        {
          "id": "A",
          "text": "AWS Budgets"
        },
        {
          "id": "B",
          "text": "Amazon Route 53"
        },
        {
          "id": "C",
          "text": "Amazon SQS"
        },
        {
          "id": "D",
          "text": "AWS WAF"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Budgets lets customers set cost or usage budgets and configure threshold-based alerts, including forecasted amounts.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-040",
      "domain": 4,
      "objective": "4.3",
      "topic": "Support resources",
      "difficulty": "beginner",
      "type": "single",
      "question": "Where can users find AWS-maintained service documentation and implementation guidance?",
      "options": [
        {
          "id": "A",
          "text": "AWS Documentation"
        },
        {
          "id": "B",
          "text": "Amazon S3 storage classes"
        },
        {
          "id": "C",
          "text": "An EC2 security group"
        },
        {
          "id": "D",
          "text": "Amazon EBS snapshots"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Documentation provides official guides, references, and service instructions.",
      "points": 50,
      "bank": "module",
      "reviewStatus": "previously-reviewed"
    },
    {
      "id": "CQ-041",
      "domain": 1,
      "objective": "1.1",
      "topic": "Cloud adoption",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which cloud benefit helps a business launch a product in a new geographical market without building a local data center?",
      "options": [
        {
          "id": "A",
          "text": "Global reach"
        },
        {
          "id": "B",
          "text": "Manual server procurement"
        },
        {
          "id": "C",
          "text": "Fixed-capacity planning"
        },
        {
          "id": "D",
          "text": "Physical hardware ownership"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Regions make it possible to provision services in different geographical areas.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-042",
      "domain": 1,
      "objective": "1.1",
      "topic": "Scalability",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An application must handle twice as many requests by adding more servers of the same size. What is this approach called?",
      "options": [
        {
          "id": "A",
          "text": "Database encryption"
        },
        {
          "id": "B",
          "text": "Horizontal scaling"
        },
        {
          "id": "C",
          "text": "Storage lifecycle management"
        },
        {
          "id": "D",
          "text": "Vertical scaling"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Horizontal scaling adds more computing instances rather than increasing the size of an existing instance.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-043",
      "domain": 1,
      "objective": "1.1",
      "topic": "Operational excellence",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which Well-Architected pillar emphasizes running workloads effectively and improving processes over time?",
      "options": [
        {
          "id": "A",
          "text": "Cost Optimization"
        },
        {
          "id": "B",
          "text": "Sustainability"
        },
        {
          "id": "C",
          "text": "Reliability"
        },
        {
          "id": "D",
          "text": "Operational Excellence"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Operational Excellence concerns operations, observability, and continuous improvement.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-044",
      "domain": 1,
      "objective": "1.1",
      "topic": "Reliability",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An architect wants a system to continue operating when one Availability Zone fails. Which approach best supports that objective?",
      "options": [
        {
          "id": "A",
          "text": "Disable health checks"
        },
        {
          "id": "B",
          "text": "Deploy across multiple Availability Zones"
        },
        {
          "id": "C",
          "text": "Deploy all instances in a single subnet"
        },
        {
          "id": "D",
          "text": "Store all backups on one server"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Using independent Availability Zones reduces dependency on a single failure location.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-045",
      "domain": 1,
      "objective": "1.1",
      "topic": "Agility",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A development team needs a temporary test environment within minutes and wants to delete it after testing. What cloud advantage is illustrated?",
      "options": [
        {
          "id": "A",
          "text": "Agility"
        },
        {
          "id": "B",
          "text": "Data residency"
        },
        {
          "id": "C",
          "text": "Dedicated tenancy"
        },
        {
          "id": "D",
          "text": "Cold storage"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "On-demand provisioning and teardown reduce the time needed to experiment.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-046",
      "domain": 1,
      "objective": "1.1",
      "topic": "Well-Architected Sustainability",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which Well-Architected pillar addresses reducing the environmental impacts of cloud workloads?",
      "options": [
        {
          "id": "A",
          "text": "Reliability"
        },
        {
          "id": "B",
          "text": "Performance Efficiency"
        },
        {
          "id": "C",
          "text": "Sustainability"
        },
        {
          "id": "D",
          "text": "Security"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Sustainability includes improving resource utilization and reducing workload environmental impact.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-047",
      "domain": 1,
      "objective": "1.1",
      "topic": "Migration replatform",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company migrates an application while making small optimizations, such as moving its database to a managed service. Which migration strategy is this?",
      "options": [
        {
          "id": "A",
          "text": "Replatform"
        },
        {
          "id": "B",
          "text": "Rehost"
        },
        {
          "id": "C",
          "text": "Retain"
        },
        {
          "id": "D",
          "text": "Retire"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Replatform makes limited cloud optimizations without redesigning the entire application.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-048",
      "domain": 1,
      "objective": "1.1",
      "topic": "Migration retire",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company discovers a legacy application that is no longer needed and decides not to migrate it. Which strategy applies?",
      "options": [
        {
          "id": "A",
          "text": "Refactor"
        },
        {
          "id": "B",
          "text": "Rehost"
        },
        {
          "id": "C",
          "text": "Retire"
        },
        {
          "id": "D",
          "text": "Repurchase"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Retire means decommissioning an application that no longer delivers value.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-049",
      "domain": 1,
      "objective": "1.1",
      "topic": "Fault tolerance",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A cloud workload continues to serve users when an individual component fails. Which attribute does it demonstrate?",
      "options": [
        {
          "id": "A",
          "text": "Data gravity"
        },
        {
          "id": "B",
          "text": "Fault tolerance"
        },
        {
          "id": "C",
          "text": "Vendor lock-in"
        },
        {
          "id": "D",
          "text": "Capital expenditure"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Fault tolerance is the ability to maintain function despite component failures.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-050",
      "domain": 1,
      "objective": "1.1",
      "topic": "Cost optimization pillar",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which Well-Architected pillar focuses on avoiding unnecessary spending while delivering business value?",
      "options": [
        {
          "id": "A",
          "text": "Operational Excellence"
        },
        {
          "id": "B",
          "text": "Cost Optimization"
        },
        {
          "id": "C",
          "text": "Reliability"
        },
        {
          "id": "D",
          "text": "Security"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Cost Optimization considers usage, appropriate services, and efficient resource allocation.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-051",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM policies",
      "difficulty": "intermediate",
      "type": "single",
      "question": "What is the primary purpose of an IAM policy?",
      "options": [
        {
          "id": "A",
          "text": "Provision an internet gateway"
        },
        {
          "id": "B",
          "text": "Cache website content"
        },
        {
          "id": "C",
          "text": "Create EC2 instance snapshots"
        },
        {
          "id": "D",
          "text": "Define allowed or denied actions on resources"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "IAM policies express permissions on AWS actions and resources.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-052",
      "domain": 2,
      "objective": "2.2",
      "topic": "Security groups",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which statement describes an EC2 security group?",
      "options": [
        {
          "id": "A",
          "text": "A stateful virtual firewall attached to a resource"
        },
        {
          "id": "B",
          "text": "A global DNS resolver"
        },
        {
          "id": "C",
          "text": "A stateless subnet filter"
        },
        {
          "id": "D",
          "text": "A billing notification service"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Security groups control allowed traffic and are stateful.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-053",
      "domain": 2,
      "objective": "2.2",
      "topic": "Network ACL",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which VPC security feature is stateless and is associated with a subnet?",
      "options": [
        {
          "id": "A",
          "text": "AWS Shield Advanced"
        },
        {
          "id": "B",
          "text": "IAM role"
        },
        {
          "id": "C",
          "text": "Network ACL"
        },
        {
          "id": "D",
          "text": "Security group"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Network ACLs evaluate inbound and outbound rules independently at the subnet boundary.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-054",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS KMS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which AWS service helps create and control cryptographic keys used for encryption?",
      "options": [
        {
          "id": "A",
          "text": "AWS Key Management Service"
        },
        {
          "id": "B",
          "text": "AWS CloudTrail"
        },
        {
          "id": "C",
          "text": "Amazon Route 53"
        },
        {
          "id": "D",
          "text": "AWS Cost Explorer"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS KMS manages cryptographic keys and integrates with many AWS services.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-055",
      "domain": 2,
      "objective": "2.2",
      "topic": "Secrets Manager",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team needs automatic rotation and secure retrieval of database credentials. Which service is designed for this purpose?",
      "options": [
        {
          "id": "A",
          "text": "AWS Secrets Manager"
        },
        {
          "id": "B",
          "text": "AWS CloudFormation"
        },
        {
          "id": "C",
          "text": "Amazon CloudFront"
        },
        {
          "id": "D",
          "text": "AWS Budgets"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Secrets Manager stores secrets securely and supports rotation workflows.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-056",
      "domain": 2,
      "objective": "2.2",
      "topic": "Amazon GuardDuty",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A security team wants to detect suspicious account and network activity using AWS threat detection. Which service fits?",
      "options": [
        {
          "id": "A",
          "text": "Amazon Route 53"
        },
        {
          "id": "B",
          "text": "Amazon EFS"
        },
        {
          "id": "C",
          "text": "AWS Pricing Calculator"
        },
        {
          "id": "D",
          "text": "Amazon GuardDuty"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "GuardDuty analyzes signals for potentially malicious and anomalous activities.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-057",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Config",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An auditor wants a record of AWS resource configuration changes over time. Which service is most suitable?",
      "options": [
        {
          "id": "A",
          "text": "AWS Config"
        },
        {
          "id": "B",
          "text": "Amazon CloudFront"
        },
        {
          "id": "C",
          "text": "Amazon SES"
        },
        {
          "id": "D",
          "text": "Amazon SQS"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS Config records resource configuration and evaluates it against rules.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-058",
      "domain": 2,
      "objective": "2.2",
      "topic": "Amazon Inspector",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which service automatically assesses supported AWS workloads for software vulnerabilities and exposures?",
      "options": [
        {
          "id": "A",
          "text": "Amazon Polly"
        },
        {
          "id": "B",
          "text": "AWS Billing Conductor"
        },
        {
          "id": "C",
          "text": "Amazon Inspector"
        },
        {
          "id": "D",
          "text": "Amazon Athena"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Amazon Inspector provides vulnerability management for supported compute and other resources.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-059",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Global Accelerator",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company needs to improve availability and performance for global users by routing traffic over the AWS global network to healthy regional endpoints. Which service helps?",
      "options": [
        {
          "id": "A",
          "text": "AWS CloudTrail"
        },
        {
          "id": "B",
          "text": "AWS Budgets"
        },
        {
          "id": "C",
          "text": "Amazon EBS"
        },
        {
          "id": "D",
          "text": "AWS Global Accelerator"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Global Accelerator directs user traffic through AWS global infrastructure to suitable endpoints.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-060",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Route 53",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which service translates domain names and supports DNS-based routing?",
      "options": [
        {
          "id": "A",
          "text": "Amazon EFS"
        },
        {
          "id": "B",
          "text": "Amazon GuardDuty"
        },
        {
          "id": "C",
          "text": "Amazon SQS"
        },
        {
          "id": "D",
          "text": "Amazon Route 53"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Route 53 provides DNS and routing policies.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-061",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon ECS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which service orchestrates Docker-compatible containers without requiring management of Kubernetes control planes?",
      "options": [
        {
          "id": "A",
          "text": "AWS Config"
        },
        {
          "id": "B",
          "text": "Amazon Athena"
        },
        {
          "id": "C",
          "text": "Amazon S3"
        },
        {
          "id": "D",
          "text": "Amazon ECS"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Amazon ECS is a fully managed container orchestration service.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-062",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Redshift",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company needs a managed data warehouse for analytical SQL queries across large data sets. Which service is appropriate?",
      "options": [
        {
          "id": "A",
          "text": "AWS WAF"
        },
        {
          "id": "B",
          "text": "Amazon Route 53"
        },
        {
          "id": "C",
          "text": "Amazon Redshift"
        },
        {
          "id": "D",
          "text": "Amazon SQS"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Redshift is designed for cloud data warehousing and analytics.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-063",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon SNS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A system needs to publish an event to multiple subscribers, including queues and endpoints. Which service enables this?",
      "options": [
        {
          "id": "A",
          "text": "Amazon SNS"
        },
        {
          "id": "B",
          "text": "AWS CloudFormation"
        },
        {
          "id": "C",
          "text": "Amazon EBS"
        },
        {
          "id": "D",
          "text": "AWS Cost Explorer"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "SNS supports publish/subscribe fan-out to multiple subscribers.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-064",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon CloudWatch",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which service collects AWS operational metrics and logs and can trigger alarms?",
      "options": [
        {
          "id": "A",
          "text": "AWS Artifact"
        },
        {
          "id": "B",
          "text": "Amazon S3 Glacier"
        },
        {
          "id": "C",
          "text": "Amazon CloudWatch"
        },
        {
          "id": "D",
          "text": "AWS IAM Identity Center"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "CloudWatch provides observability metrics, logs, alarms, and dashboards.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-065",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Pricing Calculator",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team wants to estimate the cost of a planned AWS architecture before deploying it. Which resource should it use?",
      "options": [
        {
          "id": "A",
          "text": "AWS CloudTrail"
        },
        {
          "id": "B",
          "text": "AWS Shield"
        },
        {
          "id": "C",
          "text": "Amazon Inspector"
        },
        {
          "id": "D",
          "text": "AWS Pricing Calculator"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "AWS Pricing Calculator helps estimate expected AWS service costs.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-066",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Cost Explorer",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which tool helps visualize historical and forecasted AWS spending trends?",
      "options": [
        {
          "id": "A",
          "text": "Amazon Route 53"
        },
        {
          "id": "B",
          "text": "AWS Cost Explorer"
        },
        {
          "id": "C",
          "text": "AWS Systems Manager"
        },
        {
          "id": "D",
          "text": "Amazon CloudFront"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Cost Explorer analyzes and forecasts spending and usage.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-067",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Organizations",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A business needs consolidated billing across multiple AWS accounts. Which service helps?",
      "options": [
        {
          "id": "A",
          "text": "Amazon EFS"
        },
        {
          "id": "B",
          "text": "AWS CloudTrail"
        },
        {
          "id": "C",
          "text": "AWS WAF"
        },
        {
          "id": "D",
          "text": "AWS Organizations"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "AWS Organizations supports multi-account management and consolidated billing.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-068",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Free Tier",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which AWS program offers eligible limited free usage of selected services subject to offer conditions?",
      "options": [
        {
          "id": "A",
          "text": "AWS Direct Connect"
        },
        {
          "id": "B",
          "text": "Reserved Instance Marketplace"
        },
        {
          "id": "C",
          "text": "AWS Free Tier"
        },
        {
          "id": "D",
          "text": "AWS Shield Advanced"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "AWS Free Tier includes qualifying offers with service-specific limits and conditions.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-069",
      "domain": 4,
      "objective": "4.1",
      "topic": "Savings Plans",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company has predictable compute spending and is willing to commit to consistent hourly usage for one or three years. Which discount option should it evaluate?",
      "options": [
        {
          "id": "A",
          "text": "Pay-as-you-go with no commitment"
        },
        {
          "id": "B",
          "text": "Savings Plans"
        },
        {
          "id": "C",
          "text": "Data transfer waivers"
        },
        {
          "id": "D",
          "text": "Spot capacity only"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Savings Plans offer discounted eligible compute usage in return for a usage commitment.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-070",
      "domain": 4,
      "objective": "4.1",
      "topic": "Reserved Instances",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants a commitment-based pricing discount for eligible long-running Amazon RDS database usage. Which option should it evaluate?",
      "options": [
        {
          "id": "A",
          "text": "On-demand data transfer"
        },
        {
          "id": "B",
          "text": "Reserved Instances"
        },
        {
          "id": "C",
          "text": "AWS Free Tier trials"
        },
        {
          "id": "D",
          "text": "Spot Instances"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "RDS Reserved Instances can reduce costs for eligible sustained database usage.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-071",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Budgets",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which service can monitor a cost budget and notify a team when forecasted spending crosses a threshold?",
      "options": [
        {
          "id": "A",
          "text": "Amazon S3"
        },
        {
          "id": "B",
          "text": "AWS WAF"
        },
        {
          "id": "C",
          "text": "Amazon SNS alone"
        },
        {
          "id": "D",
          "text": "AWS Budgets"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "AWS Budgets provides actual and forecasted cost and usage budget alerts.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-072",
      "domain": 4,
      "objective": "4.1",
      "topic": "Support plans",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A business wants guidance on selecting support according to response-time and advisory needs. Where should it compare current AWS options?",
      "options": [
        {
          "id": "A",
          "text": "Amazon Route 53 records"
        },
        {
          "id": "B",
          "text": "AWS Support plan documentation"
        },
        {
          "id": "C",
          "text": "Amazon S3 access logs"
        },
        {
          "id": "D",
          "text": "Amazon EBS volumes"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "AWS Support documentation lists current plans, benefits, and terms, which can change.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-073",
      "domain": 4,
      "objective": "4.1",
      "topic": "Cost allocation tags",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants to attribute AWS spending to departments such as Marketing and Research. What should it activate?",
      "options": [
        {
          "id": "A",
          "text": "VPC route tables"
        },
        {
          "id": "B",
          "text": "EC2 key pairs"
        },
        {
          "id": "C",
          "text": "AWS WAF rules"
        },
        {
          "id": "D",
          "text": "Cost allocation tags"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Cost allocation tags help categorize and report AWS costs by business dimensions.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-074",
      "domain": 4,
      "objective": "4.1",
      "topic": "Data transfer pricing",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Why might an AWS monthly bill change even when the number of running EC2 instances stays constant?",
      "options": [
        {
          "id": "A",
          "text": "Data transfer and other usage charges can vary"
        },
        {
          "id": "B",
          "text": "Every service is billed at one flat price"
        },
        {
          "id": "C",
          "text": "All outbound traffic is automatically free"
        },
        {
          "id": "D",
          "text": "EC2 compute charges are always the only charges"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "AWS pricing can include data transfer, storage, requests, and other metered usage.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-075",
      "domain": 4,
      "objective": "4.1",
      "topic": "Cost anomaly detection",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which AWS feature helps alert teams to unusual spending patterns?",
      "options": [
        {
          "id": "A",
          "text": "AWS Certificate Manager"
        },
        {
          "id": "B",
          "text": "Amazon EFS"
        },
        {
          "id": "C",
          "text": "AWS CloudTrail Lake"
        },
        {
          "id": "D",
          "text": "AWS Cost Anomaly Detection"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Cost Anomaly Detection uses models to detect unusual cloud spending.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-076",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Marketplace",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants to purchase third-party software that can be deployed on AWS. Which service provides a catalog?",
      "options": [
        {
          "id": "A",
          "text": "Amazon Route 53"
        },
        {
          "id": "B",
          "text": "AWS Artifact"
        },
        {
          "id": "C",
          "text": "AWS Marketplace"
        },
        {
          "id": "D",
          "text": "AWS Config"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "AWS Marketplace is a digital catalog of third-party software and services.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-077",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Trusted Advisor",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Which AWS service provides checks and recommendations for certain cost, security, reliability, and operational practices?",
      "options": [
        {
          "id": "A",
          "text": "AWS Trusted Advisor"
        },
        {
          "id": "B",
          "text": "AWS Lambda"
        },
        {
          "id": "C",
          "text": "Amazon EFS"
        },
        {
          "id": "D",
          "text": "Amazon DynamoDB"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Trusted Advisor offers best-practice recommendations; available checks depend on support entitlements.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-078",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS billing alerts",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A new AWS customer wants visibility into charges before the billing cycle closes. What should the customer configure?",
      "options": [
        {
          "id": "A",
          "text": "Use the AWS root user for all work"
        },
        {
          "id": "B",
          "text": "Disable Cost Explorer"
        },
        {
          "id": "C",
          "text": "Remove all resource tags"
        },
        {
          "id": "D",
          "text": "AWS Budgets notifications"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A cost budget with notifications can warn customers about rising estimated charges.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-079",
      "domain": 4,
      "objective": "4.1",
      "topic": "Cost efficiency",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company is paying for test environments that remain idle overnight. What is a sensible cost reduction?",
      "options": [
        {
          "id": "A",
          "text": "Schedule nonproduction resources to stop when not needed"
        },
        {
          "id": "B",
          "text": "Duplicate idle test environments"
        },
        {
          "id": "C",
          "text": "Increase every instance size"
        },
        {
          "id": "D",
          "text": "Disable cost visibility"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Stopping eligible idle resources can reduce metered compute cost.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "CQ-080",
      "domain": 4,
      "objective": "4.1",
      "topic": "Cost ownership",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An organization needs team-by-team reports across its AWS accounts. What combination is helpful?",
      "options": [
        {
          "id": "A",
          "text": "Only a single EC2 instance"
        },
        {
          "id": "B",
          "text": "Security groups without tags"
        },
        {
          "id": "C",
          "text": "DNS and content delivery alone"
        },
        {
          "id": "D",
          "text": "Consolidated billing and cost allocation tags"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Billing consolidation and tagging improve allocation and visibility across teams.",
      "points": 100,
      "bank": "module",
      "reviewStatus": "draft-needs-technical-review"
    }
  ],
  "practiceTests": [
    {
      "id": "PT-070",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Fargate",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A startup needs to run containers but does not want to administer container hosts; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Provide an IAM policy editor"
        },
        {
          "id": "B",
          "text": "Run supported containers without managing EC2 hosts"
        },
        {
          "id": "C",
          "text": "Store immutable backups"
        },
        {
          "id": "D",
          "text": "Build a DNS name hierarchy"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Serverless container compute removes the need to provision worker instances.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-065",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EC2",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: compute instances provide operating system control and flexible sizing?",
      "options": [
        {
          "id": "A",
          "text": "Offer a serverless queue"
        },
        {
          "id": "B",
          "text": "Act as a content delivery network"
        },
        {
          "id": "C",
          "text": "Run configurable virtual servers"
        },
        {
          "id": "D",
          "text": "Provide a managed DNS service"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Compute instances provide operating system control and flexible sizing.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-030",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM role",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An EC2 application must retrieve private objects without hard-coded secret credentials; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Create a global CDN"
        },
        {
          "id": "B",
          "text": "Store archival objects"
        },
        {
          "id": "C",
          "text": "Track hourly billing charges"
        },
        {
          "id": "D",
          "text": "Provide temporary AWS permissions to an application or service"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A compute workload assumes an identity without permanent embedded access keys.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-005",
      "domain": 1,
      "objective": "1.1",
      "topic": "High availability",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a design reduces downtime by relying on redundant components?",
      "options": [
        {
          "id": "A",
          "text": "Continue serving customers despite component failures"
        },
        {
          "id": "B",
          "text": "Remove health checks"
        },
        {
          "id": "C",
          "text": "Store every copy in one rack"
        },
        {
          "id": "D",
          "text": "Require all traffic through one machine"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A design reduces downtime by relying on redundant components.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-072",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon ECS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An application team needs to deploy multiple containerized microservices; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage encryption hardware"
        },
        {
          "id": "B",
          "text": "Host DNS records only"
        },
        {
          "id": "C",
          "text": "Create a budget forecast"
        },
        {
          "id": "D",
          "text": "Orchestrate containers using AWS-managed control-plane services"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A service schedules and manages container tasks and services.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-039",
      "domain": 2,
      "objective": "2.2",
      "topic": "Network ACL",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: an administrator evaluates inbound and outbound rules independently?",
      "options": [
        {
          "id": "A",
          "text": "Cache images worldwide"
        },
        {
          "id": "B",
          "text": "Use stateless subnet-level allow and deny rules"
        },
        {
          "id": "C",
          "text": "Perform key rotation"
        },
        {
          "id": "D",
          "text": "Manage IAM identity permissions"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "An administrator evaluates inbound and outbound rules independently.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-075",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon S3",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: object storage scales for unstructured data?",
      "options": [
        {
          "id": "A",
          "text": "Run SQL relational tables directly"
        },
        {
          "id": "B",
          "text": "Replace security groups"
        },
        {
          "id": "C",
          "text": "Store objects such as documents and backups"
        },
        {
          "id": "D",
          "text": "Provide raw CPU cores"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Object storage scales for unstructured data.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-076",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon S3",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A photo-sharing application needs durable object storage for uploaded images; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Replace security groups"
        },
        {
          "id": "B",
          "text": "Run SQL relational tables directly"
        },
        {
          "id": "C",
          "text": "Provide raw CPU cores"
        },
        {
          "id": "D",
          "text": "Store objects such as documents and backups"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Object storage scales for unstructured data.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-034",
      "domain": 2,
      "objective": "2.2",
      "topic": "Least privilege",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A new employee needs read-only access to one set of cloud reports; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Share a single access key"
        },
        {
          "id": "B",
          "text": "Give every employee administrator rights"
        },
        {
          "id": "C",
          "text": "Disable audit logging"
        },
        {
          "id": "D",
          "text": "Grant only permissions necessary for assigned tasks"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Access is deliberately limited to the minimum required.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-069",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Fargate",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: serverless container compute removes the need to provision worker instances?",
      "options": [
        {
          "id": "A",
          "text": "Build a DNS name hierarchy"
        },
        {
          "id": "B",
          "text": "Store immutable backups"
        },
        {
          "id": "C",
          "text": "Provide an IAM policy editor"
        },
        {
          "id": "D",
          "text": "Run supported containers without managing EC2 hosts"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Serverless container compute removes the need to provision worker instances.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-006",
      "domain": 1,
      "objective": "1.1",
      "topic": "High availability",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A hospital appointment service must remain accessible after an instance fails; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Remove health checks"
        },
        {
          "id": "B",
          "text": "Require all traffic through one machine"
        },
        {
          "id": "C",
          "text": "Continue serving customers despite component failures"
        },
        {
          "id": "D",
          "text": "Store every copy in one rack"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A design reduces downtime by relying on redundant components.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-035",
      "domain": 2,
      "objective": "2.2",
      "topic": "MFA",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: sign-in includes verification beyond a password?",
      "options": [
        {
          "id": "A",
          "text": "Turn off identity verification"
        },
        {
          "id": "B",
          "text": "Allow shared passwords across a team"
        },
        {
          "id": "C",
          "text": "Use only a public IP address"
        },
        {
          "id": "D",
          "text": "Require an additional authentication factor"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Sign-in includes verification beyond a password.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-031",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM policy",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: an administrator defines who can call specific AWS APIs?",
      "options": [
        {
          "id": "A",
          "text": "Encrypt network packets by itself"
        },
        {
          "id": "B",
          "text": "Deploy DNS records automatically"
        },
        {
          "id": "C",
          "text": "Store relational tables"
        },
        {
          "id": "D",
          "text": "Specify permitted or denied AWS actions"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "An administrator defines who can call specific AWS APIs.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-032",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM policy",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An auditor asks how to restrict the ability to delete S3 objects; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Specify permitted or denied AWS actions"
        },
        {
          "id": "B",
          "text": "Store relational tables"
        },
        {
          "id": "C",
          "text": "Encrypt network packets by itself"
        },
        {
          "id": "D",
          "text": "Deploy DNS records automatically"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "An administrator defines who can call specific AWS APIs.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-074",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EKS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An organization wants Kubernetes APIs and tooling for cloud container orchestration; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Track compliance agreements"
        },
        {
          "id": "B",
          "text": "Run a SQL warehouse"
        },
        {
          "id": "C",
          "text": "Run managed Kubernetes clusters"
        },
        {
          "id": "D",
          "text": "Distribute cached videos"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A service provides a managed Kubernetes environment.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-066",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EC2",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team needs Linux virtual machines to host a custom application; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Act as a content delivery network"
        },
        {
          "id": "B",
          "text": "Run configurable virtual servers"
        },
        {
          "id": "C",
          "text": "Provide a managed DNS service"
        },
        {
          "id": "D",
          "text": "Offer a serverless queue"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Compute instances provide operating system control and flexible sizing.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-036",
      "domain": 2,
      "objective": "2.2",
      "topic": "MFA",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants to reduce risk if an employee password is stolen; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Turn off identity verification"
        },
        {
          "id": "B",
          "text": "Require an additional authentication factor"
        },
        {
          "id": "C",
          "text": "Allow shared passwords across a team"
        },
        {
          "id": "D",
          "text": "Use only a public IP address"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Sign-in includes verification beyond a password.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-068",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Lambda",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An image upload should trigger a short image-thumbnail creation process; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Operate a dedicated DNS resolver only"
        },
        {
          "id": "B",
          "text": "Maintain a physical rack"
        },
        {
          "id": "C",
          "text": "Provide persistent block volumes"
        },
        {
          "id": "D",
          "text": "Execute event-driven functions without managing servers"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Function code runs in response to events without managing underlying servers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-077",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EBS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: block storage volumes are used with compatible EC2 workloads?",
      "options": [
        {
          "id": "A",
          "text": "Register public domains"
        },
        {
          "id": "B",
          "text": "Attach persistent block volumes to EC2 instances"
        },
        {
          "id": "C",
          "text": "Publish asynchronous notifications"
        },
        {
          "id": "D",
          "text": "Evaluate IAM access grants"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Block storage volumes are used with compatible EC2 workloads.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-004",
      "domain": 1,
      "objective": "1.1",
      "topic": "Elasticity",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An online ticket seller has steep demand increases for only two hours per week; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Only increase instance size manually"
        },
        {
          "id": "B",
          "text": "Adjust resources in response to changing demand"
        },
        {
          "id": "C",
          "text": "Keep maximum capacity running year-round"
        },
        {
          "id": "D",
          "text": "Prevent scaling during traffic spikes"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service adds capacity during peak demand and reduces it afterward.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-067",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Lambda",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: function code runs in response to events without managing underlying servers?",
      "options": [
        {
          "id": "A",
          "text": "Operate a dedicated DNS resolver only"
        },
        {
          "id": "B",
          "text": "Execute event-driven functions without managing servers"
        },
        {
          "id": "C",
          "text": "Maintain a physical rack"
        },
        {
          "id": "D",
          "text": "Provide persistent block volumes"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Function code runs in response to events without managing underlying servers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-078",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EBS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An EC2 database needs persistent block-level disks; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Publish asynchronous notifications"
        },
        {
          "id": "B",
          "text": "Register public domains"
        },
        {
          "id": "C",
          "text": "Attach persistent block volumes to EC2 instances"
        },
        {
          "id": "D",
          "text": "Evaluate IAM access grants"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Block storage volumes are used with compatible EC2 workloads.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-109",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Cost Explorer",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: historical and forecasted cost analysis helps identify spending patterns?",
      "options": [
        {
          "id": "A",
          "text": "Analyze usage and spending trends"
        },
        {
          "id": "B",
          "text": "Manage customer IAM permissions"
        },
        {
          "id": "C",
          "text": "Create EBS file systems"
        },
        {
          "id": "D",
          "text": "Secure workloads from DDoS"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Historical and forecasted cost analysis helps identify spending patterns.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-073",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EKS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service provides a managed Kubernetes environment?",
      "options": [
        {
          "id": "A",
          "text": "Distribute cached videos"
        },
        {
          "id": "B",
          "text": "Run managed Kubernetes clusters"
        },
        {
          "id": "C",
          "text": "Run a SQL warehouse"
        },
        {
          "id": "D",
          "text": "Track compliance agreements"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service provides a managed Kubernetes environment.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-071",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon ECS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service schedules and manages container tasks and services?",
      "options": [
        {
          "id": "A",
          "text": "Manage encryption hardware"
        },
        {
          "id": "B",
          "text": "Orchestrate containers using AWS-managed control-plane services"
        },
        {
          "id": "C",
          "text": "Host DNS records only"
        },
        {
          "id": "D",
          "text": "Create a budget forecast"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service schedules and manages container tasks and services.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-111",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Pricing Calculator",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: pricing estimates support architecture planning and comparison?",
      "options": [
        {
          "id": "A",
          "text": "Estimate potential AWS service costs before deployment"
        },
        {
          "id": "B",
          "text": "Run DNS queries only"
        },
        {
          "id": "C",
          "text": "Detect host intrusion automatically"
        },
        {
          "id": "D",
          "text": "Manage data center access badges"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Pricing estimates support architecture planning and comparison.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-108",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Budgets",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A product manager wants an email before forecasted spend exceeds the monthly target; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Create spending budgets and threshold alerts"
        },
        {
          "id": "B",
          "text": "Provide global caching"
        },
        {
          "id": "C",
          "text": "Host virtual servers"
        },
        {
          "id": "D",
          "text": "Manage subnet routing"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Budget alerts help manage actual and forecasted cloud spending.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-001",
      "domain": 1,
      "objective": "1.1",
      "topic": "Economies of scale",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a provider spreads fixed infrastructure costs over a large number of customers?",
      "options": [
        {
          "id": "A",
          "text": "Mandatory fixed-capacity planning"
        },
        {
          "id": "B",
          "text": "Upfront data center purchasing"
        },
        {
          "id": "C",
          "text": "Running every server manually"
        },
        {
          "id": "D",
          "text": "Lower unit costs at large cloud scale"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A provider spreads fixed infrastructure costs over a large number of customers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-009",
      "domain": 1,
      "objective": "1.1",
      "topic": "Global infrastructure",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: cloud providers operate geographically dispersed infrastructure?",
      "options": [
        {
          "id": "A",
          "text": "Use one physical server worldwide"
        },
        {
          "id": "B",
          "text": "Deploy resources geographically near users"
        },
        {
          "id": "C",
          "text": "Place all infrastructure in one local office"
        },
        {
          "id": "D",
          "text": "Disable geographically distributed delivery"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Cloud providers operate geographically dispersed infrastructure.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-002",
      "domain": 1,
      "objective": "1.1",
      "topic": "Economies of scale",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A startup asks why a large cloud provider can offer competitive pay-as-you-go prices; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Mandatory fixed-capacity planning"
        },
        {
          "id": "B",
          "text": "Upfront data center purchasing"
        },
        {
          "id": "C",
          "text": "Lower unit costs at large cloud scale"
        },
        {
          "id": "D",
          "text": "Running every server manually"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A provider spreads fixed infrastructure costs over a large number of customers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-038",
      "domain": 2,
      "objective": "2.2",
      "topic": "Security group",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An EC2 web server must accept HTTPS while blocking unwanted inbound ports; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Calculate monthly costs"
        },
        {
          "id": "B",
          "text": "Provide stateless subnet-level rules"
        },
        {
          "id": "C",
          "text": "Statefully control permitted traffic to supported resources"
        },
        {
          "id": "D",
          "text": "Store encryption keys"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Traffic rules are enforced at an instance-level network boundary.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-008",
      "domain": 1,
      "objective": "1.1",
      "topic": "Agility",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Developers need three independent short-lived development environments this morning; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Provision resources quickly to test new ideas"
        },
        {
          "id": "B",
          "text": "Wait for physical server deliveries"
        },
        {
          "id": "C",
          "text": "Purchase equipment before every experiment"
        },
        {
          "id": "D",
          "text": "Plan fixed inventory five years ahead"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A team creates a temporary cloud environment in minutes.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-029",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM role",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a compute workload assumes an identity without permanent embedded access keys?",
      "options": [
        {
          "id": "A",
          "text": "Track hourly billing charges"
        },
        {
          "id": "B",
          "text": "Store archival objects"
        },
        {
          "id": "C",
          "text": "Create a global CDN"
        },
        {
          "id": "D",
          "text": "Provide temporary AWS permissions to an application or service"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A compute workload assumes an identity without permanent embedded access keys.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-110",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Cost Explorer",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A finance analyst wants to compare compute expenditure across recent months; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Analyze usage and spending trends"
        },
        {
          "id": "B",
          "text": "Manage customer IAM permissions"
        },
        {
          "id": "C",
          "text": "Create EBS file systems"
        },
        {
          "id": "D",
          "text": "Secure workloads from DDoS"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Historical and forecasted cost analysis helps identify spending patterns.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-007",
      "domain": 1,
      "objective": "1.1",
      "topic": "Agility",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a team creates a temporary cloud environment in minutes?",
      "options": [
        {
          "id": "A",
          "text": "Wait for physical server deliveries"
        },
        {
          "id": "B",
          "text": "Plan fixed inventory five years ahead"
        },
        {
          "id": "C",
          "text": "Provision resources quickly to test new ideas"
        },
        {
          "id": "D",
          "text": "Purchase equipment before every experiment"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A team creates a temporary cloud environment in minutes.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-107",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Budgets",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: budget alerts help manage actual and forecasted cloud spending?",
      "options": [
        {
          "id": "A",
          "text": "Create spending budgets and threshold alerts"
        },
        {
          "id": "B",
          "text": "Host virtual servers"
        },
        {
          "id": "C",
          "text": "Manage subnet routing"
        },
        {
          "id": "D",
          "text": "Provide global caching"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Budget alerts help manage actual and forecasted cloud spending.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-003",
      "domain": 1,
      "objective": "1.1",
      "topic": "Elasticity",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service adds capacity during peak demand and reduces it afterward?",
      "options": [
        {
          "id": "A",
          "text": "Prevent scaling during traffic spikes"
        },
        {
          "id": "B",
          "text": "Only increase instance size manually"
        },
        {
          "id": "C",
          "text": "Keep maximum capacity running year-round"
        },
        {
          "id": "D",
          "text": "Adjust resources in response to changing demand"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A service adds capacity during peak demand and reduces it afterward.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-033",
      "domain": 2,
      "objective": "2.2",
      "topic": "Least privilege",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: access is deliberately limited to the minimum required?",
      "options": [
        {
          "id": "A",
          "text": "Share a single access key"
        },
        {
          "id": "B",
          "text": "Disable audit logging"
        },
        {
          "id": "C",
          "text": "Grant only permissions necessary for assigned tasks"
        },
        {
          "id": "D",
          "text": "Give every employee administrator rights"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Access is deliberately limited to the minimum required.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-040",
      "domain": 2,
      "objective": "2.2",
      "topic": "Network ACL",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team wants an additional subnet boundary filter alongside instance security groups; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Use stateless subnet-level allow and deny rules"
        },
        {
          "id": "B",
          "text": "Manage IAM identity permissions"
        },
        {
          "id": "C",
          "text": "Cache images worldwide"
        },
        {
          "id": "D",
          "text": "Perform key rotation"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "An administrator evaluates inbound and outbound rules independently.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-037",
      "domain": 2,
      "objective": "2.2",
      "topic": "Security group",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: traffic rules are enforced at an instance-level network boundary?",
      "options": [
        {
          "id": "A",
          "text": "Statefully control permitted traffic to supported resources"
        },
        {
          "id": "B",
          "text": "Provide stateless subnet-level rules"
        },
        {
          "id": "C",
          "text": "Store encryption keys"
        },
        {
          "id": "D",
          "text": "Calculate monthly costs"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Traffic rules are enforced at an instance-level network boundary.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-015",
      "domain": 1,
      "objective": "1.1",
      "topic": "Performance Efficiency",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: an architecture uses appropriate services as needs evolve?",
      "options": [
        {
          "id": "A",
          "text": "Choose and adjust resources to meet workload needs efficiently"
        },
        {
          "id": "B",
          "text": "Use only one service for all workloads"
        },
        {
          "id": "C",
          "text": "Always choose the biggest instance"
        },
        {
          "id": "D",
          "text": "Ignore resource utilization"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "An architecture uses appropriate services as needs evolve.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-011",
      "domain": 1,
      "objective": "1.1",
      "topic": "Operational Excellence",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a team uses runbooks, automation, and lessons learned?",
      "options": [
        {
          "id": "A",
          "text": "Disable operational monitoring"
        },
        {
          "id": "B",
          "text": "Run, monitor, and improve workloads continually"
        },
        {
          "id": "C",
          "text": "Ignore recurring incidents"
        },
        {
          "id": "D",
          "text": "Avoid documenting operations"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A team uses runbooks, automation, and lessons learned.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-086",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Aurora",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants a performant managed relational engine with supported familiar SQL clients; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run DNS name registration"
        },
        {
          "id": "B",
          "text": "Provide a cloud-optimized relational database engine compatible with MySQL or PostgreSQL"
        },
        {
          "id": "C",
          "text": "Publish queued messages"
        },
        {
          "id": "D",
          "text": "Manage subnet access lists"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A managed relational engine provides MySQL and PostgreSQL compatibility options.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-047",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Artifact",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: compliance teams retrieve AWS reports and agreements?",
      "options": [
        {
          "id": "A",
          "text": "Run container workloads"
        },
        {
          "id": "B",
          "text": "Provide access to AWS compliance reports and agreements"
        },
        {
          "id": "C",
          "text": "Track network latency"
        },
        {
          "id": "D",
          "text": "Resolve public DNS queries"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Compliance teams retrieve AWS reports and agreements.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-010",
      "domain": 1,
      "objective": "1.1",
      "topic": "Global infrastructure",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A publisher is expanding a website to customers in Asia and Europe; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Deploy resources geographically near users"
        },
        {
          "id": "B",
          "text": "Use one physical server worldwide"
        },
        {
          "id": "C",
          "text": "Place all infrastructure in one local office"
        },
        {
          "id": "D",
          "text": "Disable geographically distributed delivery"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Cloud providers operate geographically dispersed infrastructure.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-044",
      "domain": 2,
      "objective": "2.2",
      "topic": "CloudWatch",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Operations needs a notification when CPU utilization exceeds a threshold; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Provide dedicated fiber connectivity"
        },
        {
          "id": "B",
          "text": "Maintain compliance contracts"
        },
        {
          "id": "C",
          "text": "Collect and alert on operational metrics and logs"
        },
        {
          "id": "D",
          "text": "Create IAM permission policies"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A monitoring service tracks application metrics and can trigger alarms.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-016",
      "domain": 1,
      "objective": "1.1",
      "topic": "Performance Efficiency",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A data team wants faster queries without excessive overprovisioning; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Choose and adjust resources to meet workload needs efficiently"
        },
        {
          "id": "B",
          "text": "Ignore resource utilization"
        },
        {
          "id": "C",
          "text": "Use only one service for all workloads"
        },
        {
          "id": "D",
          "text": "Always choose the biggest instance"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "An architecture uses appropriate services as needs evolve.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-085",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Aurora",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a managed relational engine provides MySQL and PostgreSQL compatibility options?",
      "options": [
        {
          "id": "A",
          "text": "Manage subnet access lists"
        },
        {
          "id": "B",
          "text": "Publish queued messages"
        },
        {
          "id": "C",
          "text": "Provide a cloud-optimized relational database engine compatible with MySQL or PostgreSQL"
        },
        {
          "id": "D",
          "text": "Run DNS name registration"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A managed relational engine provides MySQL and PostgreSQL compatibility options.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-090",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Athena",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A data scientist wants to query CSV and Parquet files in S3 directly; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage VPC public DNS only"
        },
        {
          "id": "B",
          "text": "Run a virtual machine OS"
        },
        {
          "id": "C",
          "text": "Query data in Amazon S3 using SQL without managing query servers"
        },
        {
          "id": "D",
          "text": "Monitor root login attempts"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A serverless query service reads datasets stored in object storage.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-089",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Athena",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a serverless query service reads datasets stored in object storage?",
      "options": [
        {
          "id": "A",
          "text": "Run a virtual machine OS"
        },
        {
          "id": "B",
          "text": "Query data in Amazon S3 using SQL without managing query servers"
        },
        {
          "id": "C",
          "text": "Monitor root login attempts"
        },
        {
          "id": "D",
          "text": "Manage VPC public DNS only"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A serverless query service reads datasets stored in object storage.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-081",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon RDS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: managed database service simplifies backups and infrastructure operations?",
      "options": [
        {
          "id": "A",
          "text": "Run pub/sub notification topics"
        },
        {
          "id": "B",
          "text": "Provide a virtual firewall"
        },
        {
          "id": "C",
          "text": "Cache website assets across edge locations"
        },
        {
          "id": "D",
          "text": "Manage relational databases with engine support and automated operations"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Managed database service simplifies backups and infrastructure operations.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-052",
      "domain": 2,
      "objective": "2.2",
      "topic": "Secrets Manager",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team wants scheduled rotation of production database credentials; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Provide a virtual private network"
        },
        {
          "id": "B",
          "text": "Store and rotate application secrets"
        },
        {
          "id": "C",
          "text": "Manage cloud cost forecasts"
        },
        {
          "id": "D",
          "text": "Distribute static websites"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service retrieves and rotates secrets securely.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-091",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon SQS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a managed queue decouples senders and consumers?",
      "options": [
        {
          "id": "A",
          "text": "Buffer work using a managed message queue"
        },
        {
          "id": "B",
          "text": "Provide domain registration"
        },
        {
          "id": "C",
          "text": "Publish messages to many independent subscribers simultaneously"
        },
        {
          "id": "D",
          "text": "Encrypt volumes by default"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A managed queue decouples senders and consumers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-048",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Artifact",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A bank needs to download available AWS third-party audit documentation; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run container workloads"
        },
        {
          "id": "B",
          "text": "Resolve public DNS queries"
        },
        {
          "id": "C",
          "text": "Track network latency"
        },
        {
          "id": "D",
          "text": "Provide access to AWS compliance reports and agreements"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Compliance teams retrieve AWS reports and agreements.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-083",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon DynamoDB",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service offers low-latency NoSQL storage without database server management?",
      "options": [
        {
          "id": "A",
          "text": "Run EC2 instance images"
        },
        {
          "id": "B",
          "text": "Provide a managed NoSQL key-value and document database"
        },
        {
          "id": "C",
          "text": "Create network subnets"
        },
        {
          "id": "D",
          "text": "Manage user passwords only"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service offers low-latency NoSQL storage without database server management.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-112",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Pricing Calculator",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An architect needs a cost estimate for a proposed three-tier application; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Detect host intrusion automatically"
        },
        {
          "id": "B",
          "text": "Manage data center access badges"
        },
        {
          "id": "C",
          "text": "Run DNS queries only"
        },
        {
          "id": "D",
          "text": "Estimate potential AWS service costs before deployment"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Pricing estimates support architecture planning and comparison.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-013",
      "domain": 1,
      "objective": "1.1",
      "topic": "Reliability",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: an architect evaluates recovery paths and fault tolerance?",
      "options": [
        {
          "id": "A",
          "text": "Prevent all operational alarms"
        },
        {
          "id": "B",
          "text": "Avoid backups entirely"
        },
        {
          "id": "C",
          "text": "Recover from failures and meet service availability needs"
        },
        {
          "id": "D",
          "text": "Optimize only color themes"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "An architect evaluates recovery paths and fault tolerance.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-116",
      "domain": 4,
      "objective": "4.1",
      "topic": "Savings Plans",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company has a steady baseline of eligible compute spending; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Guarantee free internet egress"
        },
        {
          "id": "B",
          "text": "Discount eligible compute usage through a one- or three-year spend commitment"
        },
        {
          "id": "C",
          "text": "Provide always-free EC2 instances"
        },
        {
          "id": "D",
          "text": "Replace all storage costs"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Commitment-based compute discounts can reduce predictable costs.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-050",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS KMS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A database administrator needs customer-managed keys for supported encryption; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage encryption keys integrated with AWS services"
        },
        {
          "id": "B",
          "text": "Balance HTTP traffic"
        },
        {
          "id": "C",
          "text": "Create a DNS zone"
        },
        {
          "id": "D",
          "text": "Store code repositories"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A service creates and controls cryptographic key usage.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-012",
      "domain": 1,
      "objective": "1.1",
      "topic": "Operational Excellence",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Operators want to reduce recurring incident recovery time; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Avoid documenting operations"
        },
        {
          "id": "B",
          "text": "Disable operational monitoring"
        },
        {
          "id": "C",
          "text": "Ignore recurring incidents"
        },
        {
          "id": "D",
          "text": "Run, monitor, and improve workloads continually"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A team uses runbooks, automation, and lessons learned.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-113",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Organizations",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: an organization organizes account governance and aggregated billing?",
      "options": [
        {
          "id": "A",
          "text": "Run SQL over S3"
        },
        {
          "id": "B",
          "text": "Store high-volume objects"
        },
        {
          "id": "C",
          "text": "Manage multiple AWS accounts with consolidated billing"
        },
        {
          "id": "D",
          "text": "Operate EC2 load balancers"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "An organization organizes account governance and aggregated billing.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-082",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon RDS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants a managed MySQL-compatible relational database; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run pub/sub notification topics"
        },
        {
          "id": "B",
          "text": "Manage relational databases with engine support and automated operations"
        },
        {
          "id": "C",
          "text": "Cache website assets across edge locations"
        },
        {
          "id": "D",
          "text": "Provide a virtual firewall"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Managed database service simplifies backups and infrastructure operations.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-114",
      "domain": 4,
      "objective": "4.1",
      "topic": "AWS Organizations",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A business has a dozen AWS accounts and needs a consolidated bill; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run SQL over S3"
        },
        {
          "id": "B",
          "text": "Operate EC2 load balancers"
        },
        {
          "id": "C",
          "text": "Store high-volume objects"
        },
        {
          "id": "D",
          "text": "Manage multiple AWS accounts with consolidated billing"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "An organization organizes account governance and aggregated billing.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-018",
      "domain": 1,
      "objective": "1.1",
      "topic": "Cost Optimization",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A department finds hundreds of unused test resources on its bill; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Buy unused capacity indefinitely"
        },
        {
          "id": "B",
          "text": "Turn off cost monitoring"
        },
        {
          "id": "C",
          "text": "Align spending with measurable business value"
        },
        {
          "id": "D",
          "text": "Avoid measuring resource usage"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A company removes waste while maintaining business outcomes.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-115",
      "domain": 4,
      "objective": "4.1",
      "topic": "Savings Plans",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: commitment-based compute discounts can reduce predictable costs?",
      "options": [
        {
          "id": "A",
          "text": "Discount eligible compute usage through a one- or three-year spend commitment"
        },
        {
          "id": "B",
          "text": "Guarantee free internet egress"
        },
        {
          "id": "C",
          "text": "Replace all storage costs"
        },
        {
          "id": "D",
          "text": "Provide always-free EC2 instances"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Commitment-based compute discounts can reduce predictable costs.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-046",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Config",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Auditors need to know when a bucket configuration changed; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Publish messages to subscribers"
        },
        {
          "id": "B",
          "text": "Replace all application logs"
        },
        {
          "id": "C",
          "text": "Manage relational backups only"
        },
        {
          "id": "D",
          "text": "Track AWS resource configurations and compliance rules"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A team evaluates configuration drift against approved settings.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-045",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Config",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a team evaluates configuration drift against approved settings?",
      "options": [
        {
          "id": "A",
          "text": "Track AWS resource configurations and compliance rules"
        },
        {
          "id": "B",
          "text": "Manage relational backups only"
        },
        {
          "id": "C",
          "text": "Publish messages to subscribers"
        },
        {
          "id": "D",
          "text": "Replace all application logs"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A team evaluates configuration drift against approved settings.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-043",
      "domain": 2,
      "objective": "2.2",
      "topic": "CloudWatch",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a monitoring service tracks application metrics and can trigger alarms?",
      "options": [
        {
          "id": "A",
          "text": "Create IAM permission policies"
        },
        {
          "id": "B",
          "text": "Maintain compliance contracts"
        },
        {
          "id": "C",
          "text": "Provide dedicated fiber connectivity"
        },
        {
          "id": "D",
          "text": "Collect and alert on operational metrics and logs"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A monitoring service tracks application metrics and can trigger alarms.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-014",
      "domain": 1,
      "objective": "1.1",
      "topic": "Reliability",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A payment system needs a defined recovery objective after failure; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Prevent all operational alarms"
        },
        {
          "id": "B",
          "text": "Avoid backups entirely"
        },
        {
          "id": "C",
          "text": "Recover from failures and meet service availability needs"
        },
        {
          "id": "D",
          "text": "Optimize only color themes"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "An architect evaluates recovery paths and fault tolerance.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-088",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Redshift",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An analyst must report on billions of historical sales records; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage EC2 bootstrap scripts"
        },
        {
          "id": "B",
          "text": "Analyze large datasets with a cloud data warehouse"
        },
        {
          "id": "C",
          "text": "Route HTTPS requests by path"
        },
        {
          "id": "D",
          "text": "Store IAM role credentials"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A column-oriented analytical service supports complex queries over large data.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-084",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon DynamoDB",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A mobile app needs massive-scale key-value lookups with predictable latency; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run EC2 instance images"
        },
        {
          "id": "B",
          "text": "Manage user passwords only"
        },
        {
          "id": "C",
          "text": "Create network subnets"
        },
        {
          "id": "D",
          "text": "Provide a managed NoSQL key-value and document database"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A service offers low-latency NoSQL storage without database server management.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-049",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS KMS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service creates and controls cryptographic key usage?",
      "options": [
        {
          "id": "A",
          "text": "Balance HTTP traffic"
        },
        {
          "id": "B",
          "text": "Create a DNS zone"
        },
        {
          "id": "C",
          "text": "Manage encryption keys integrated with AWS services"
        },
        {
          "id": "D",
          "text": "Store code repositories"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A service creates and controls cryptographic key usage.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-051",
      "domain": 2,
      "objective": "2.2",
      "topic": "Secrets Manager",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service retrieves and rotates secrets securely?",
      "options": [
        {
          "id": "A",
          "text": "Provide a virtual private network"
        },
        {
          "id": "B",
          "text": "Store and rotate application secrets"
        },
        {
          "id": "C",
          "text": "Manage cloud cost forecasts"
        },
        {
          "id": "D",
          "text": "Distribute static websites"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service retrieves and rotates secrets securely.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-092",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon SQS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An order service must hold messages until backend workers process them; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Publish messages to many independent subscribers simultaneously"
        },
        {
          "id": "B",
          "text": "Provide domain registration"
        },
        {
          "id": "C",
          "text": "Buffer work using a managed message queue"
        },
        {
          "id": "D",
          "text": "Encrypt volumes by default"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A managed queue decouples senders and consumers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-017",
      "domain": 1,
      "objective": "1.1",
      "topic": "Cost Optimization",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a company removes waste while maintaining business outcomes?",
      "options": [
        {
          "id": "A",
          "text": "Avoid measuring resource usage"
        },
        {
          "id": "B",
          "text": "Buy unused capacity indefinitely"
        },
        {
          "id": "C",
          "text": "Turn off cost monitoring"
        },
        {
          "id": "D",
          "text": "Align spending with measurable business value"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A company removes waste while maintaining business outcomes.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-042",
      "domain": 2,
      "objective": "2.2",
      "topic": "CloudTrail",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An investigator needs to identify when an IAM policy was changed; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Scale EC2 instances using CPU thresholds"
        },
        {
          "id": "B",
          "text": "Record AWS API and account activity events"
        },
        {
          "id": "C",
          "text": "Cache global website assets"
        },
        {
          "id": "D",
          "text": "Calculate estimated prices"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A service provides evidence of who performed AWS control-plane actions.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-080",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EFS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Multiple Linux web servers need a shared POSIX-style file system; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Track AWS account compliance reports"
        },
        {
          "id": "B",
          "text": "Share managed elastic file storage across Linux instances"
        },
        {
          "id": "C",
          "text": "Provide serverless SQL analytics"
        },
        {
          "id": "D",
          "text": "Create DNS weighted routing"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Elastic shared file storage supports concurrent access.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-041",
      "domain": 2,
      "objective": "2.2",
      "topic": "CloudTrail",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service provides evidence of who performed AWS control-plane actions?",
      "options": [
        {
          "id": "A",
          "text": "Record AWS API and account activity events"
        },
        {
          "id": "B",
          "text": "Cache global website assets"
        },
        {
          "id": "C",
          "text": "Scale EC2 instances using CPU thresholds"
        },
        {
          "id": "D",
          "text": "Calculate estimated prices"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A service provides evidence of who performed AWS control-plane actions.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-079",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EFS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: elastic shared file storage supports concurrent access?",
      "options": [
        {
          "id": "A",
          "text": "Create DNS weighted routing"
        },
        {
          "id": "B",
          "text": "Provide serverless SQL analytics"
        },
        {
          "id": "C",
          "text": "Share managed elastic file storage across Linux instances"
        },
        {
          "id": "D",
          "text": "Track AWS account compliance reports"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Elastic shared file storage supports concurrent access.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-087",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Redshift",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a column-oriented analytical service supports complex queries over large data?",
      "options": [
        {
          "id": "A",
          "text": "Manage EC2 bootstrap scripts"
        },
        {
          "id": "B",
          "text": "Route HTTPS requests by path"
        },
        {
          "id": "C",
          "text": "Store IAM role credentials"
        },
        {
          "id": "D",
          "text": "Analyze large datasets with a cloud data warehouse"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A column-oriented analytical service supports complex queries over large data.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-063",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Organizations SCP",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: service control policies establish limits on permissions in member accounts?",
      "options": [
        {
          "id": "A",
          "text": "Set permission guardrails across organization accounts"
        },
        {
          "id": "B",
          "text": "Grant an IAM user every permission directly"
        },
        {
          "id": "C",
          "text": "Resize EBS volumes automatically"
        },
        {
          "id": "D",
          "text": "Cache web assets worldwide"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Service control policies establish limits on permissions in member accounts.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-100",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon CloudFront",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Viewers on multiple continents need faster delivery of static web assets; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage database credentials"
        },
        {
          "id": "B",
          "text": "Enforce IAM account membership"
        },
        {
          "id": "C",
          "text": "Cache and deliver content through distributed edge locations"
        },
        {
          "id": "D",
          "text": "Provision EBS disks"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A global CDN reduces latency for distributed users.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-057",
      "domain": 2,
      "objective": "2.2",
      "topic": "Amazon GuardDuty",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: threat detection analyzes AWS telemetry for malicious behavior?",
      "options": [
        {
          "id": "A",
          "text": "Archive objects indefinitely"
        },
        {
          "id": "B",
          "text": "Provision VPC route tables"
        },
        {
          "id": "C",
          "text": "Run container orchestration"
        },
        {
          "id": "D",
          "text": "Detect suspicious AWS account and workload activity"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Threat detection analyzes AWS telemetry for malicious behavior.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-098",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Route 53",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company's domain must resolve to its web application endpoints; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Provision server disks"
        },
        {
          "id": "B",
          "text": "Provide scalable DNS resolution and routing policies"
        },
        {
          "id": "C",
          "text": "Manage database snapshots"
        },
        {
          "id": "D",
          "text": "Run distributed message queues"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A managed DNS service routes domain requests.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-025",
      "domain": 1,
      "objective": "1.1",
      "topic": "Refactor",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: an application architecture is substantially changed during migration?",
      "options": [
        {
          "id": "A",
          "text": "Keep all technical dependencies unchanged"
        },
        {
          "id": "B",
          "text": "Only change the hosting address"
        },
        {
          "id": "C",
          "text": "Redesign an application to take advantage of cloud-native capabilities"
        },
        {
          "id": "D",
          "text": "Remove the application from use"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "An application architecture is substantially changed during migration.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-105",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Direct Connect",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a dedicated link can give more predictable private connectivity?",
      "options": [
        {
          "id": "A",
          "text": "Offer browser caching worldwide"
        },
        {
          "id": "B",
          "text": "Generate threat detection alerts"
        },
        {
          "id": "C",
          "text": "Provide a dedicated network connection from premises to AWS"
        },
        {
          "id": "D",
          "text": "Create SQL database schemas"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A dedicated link can give more predictable private connectivity.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-119",
      "domain": 4,
      "objective": "4.1",
      "topic": "Cost allocation tags",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: tags can help attribute spend to teams and projects?",
      "options": [
        {
          "id": "A",
          "text": "Increase Amazon EC2 CPU clocks"
        },
        {
          "id": "B",
          "text": "Run managed analytics queries"
        },
        {
          "id": "C",
          "text": "Categorize AWS charges by business attributes"
        },
        {
          "id": "D",
          "text": "Control subnet ingress ports"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Tags can help attribute spend to teams and projects.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-028",
      "domain": 1,
      "objective": "1.1",
      "topic": "Shared responsibility",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A compliance officer asks who protects the physical servers versus user permissions; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "AWS secures the cloud infrastructure and customers secure what they configure"
        },
        {
          "id": "B",
          "text": "Customers maintain AWS data center buildings"
        },
        {
          "id": "C",
          "text": "AWS manages all customer data access policies"
        },
        {
          "id": "D",
          "text": "Responsibility is determined by price only"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Security tasks are divided between a cloud provider and its customers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-023",
      "domain": 1,
      "objective": "1.1",
      "topic": "Replatform",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a team moves a workload and adopts some managed components?",
      "options": [
        {
          "id": "A",
          "text": "Delete the application entirely"
        },
        {
          "id": "B",
          "text": "Retain everything on premises"
        },
        {
          "id": "C",
          "text": "Require a complete rewrite"
        },
        {
          "id": "D",
          "text": "Make limited optimizations during migration"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A team moves a workload and adopts some managed components.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-095",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EventBridge",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: event routing connects producers and supported destinations?",
      "options": [
        {
          "id": "A",
          "text": "Mount shared storage on Linux"
        },
        {
          "id": "B",
          "text": "Store encrypted backups"
        },
        {
          "id": "C",
          "text": "Allocate public IPv4 addresses"
        },
        {
          "id": "D",
          "text": "Route events to targets using event buses and rules"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Event routing connects producers and supported destinations.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-102",
      "domain": 3,
      "objective": "3.3",
      "topic": "Elastic Load Balancing",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A web tier needs to route requests among multiple servers; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage storage lifecycle policies"
        },
        {
          "id": "B",
          "text": "Issue compliance agreements"
        },
        {
          "id": "C",
          "text": "Distribute incoming traffic across healthy targets"
        },
        {
          "id": "D",
          "text": "Calculate AWS budgets"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Load balancing improves use of healthy targets and application resilience.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-054",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS WAF",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An online shop wants to block common SQL injection requests; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run SQL analytics on S3"
        },
        {
          "id": "B",
          "text": "Provide EBS block storage"
        },
        {
          "id": "C",
          "text": "Filter malicious HTTP and HTTPS requests"
        },
        {
          "id": "D",
          "text": "Calculate discounted compute prices"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A service evaluates web request rules to protect applications.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-096",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon EventBridge",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A SaaS event should trigger different workflows according to its attributes; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Allocate public IPv4 addresses"
        },
        {
          "id": "B",
          "text": "Mount shared storage on Linux"
        },
        {
          "id": "C",
          "text": "Route events to targets using event buses and rules"
        },
        {
          "id": "D",
          "text": "Store encrypted backups"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Event routing connects producers and supported destinations.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-104",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon VPC",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A business needs isolated IP address space for a new cloud application; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Publish subscriber notifications"
        },
        {
          "id": "B",
          "text": "Run data warehouse queries"
        },
        {
          "id": "C",
          "text": "Create logically isolated networking environments in AWS"
        },
        {
          "id": "D",
          "text": "Manage financial reports"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Virtual private networking lets teams control subnets and routing.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-059",
      "domain": 2,
      "objective": "2.2",
      "topic": "Amazon Inspector",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: vulnerability management detects weaknesses in supported workloads?",
      "options": [
        {
          "id": "A",
          "text": "Run managed SQL data warehouses"
        },
        {
          "id": "B",
          "text": "Publish mobile notifications"
        },
        {
          "id": "C",
          "text": "Provide global DNS records"
        },
        {
          "id": "D",
          "text": "Assess supported compute workloads for vulnerabilities"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Vulnerability management detects weaknesses in supported workloads.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-019",
      "domain": 1,
      "objective": "1.1",
      "topic": "Sustainability",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a team improves utilization and measures environmental impact?",
      "options": [
        {
          "id": "A",
          "text": "Ignore energy consumption"
        },
        {
          "id": "B",
          "text": "Reduce the environmental impact of running workloads"
        },
        {
          "id": "C",
          "text": "Duplicate workloads without purpose"
        },
        {
          "id": "D",
          "text": "Always increase idle infrastructure"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A team improves utilization and measures environmental impact.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-020",
      "domain": 1,
      "objective": "1.1",
      "topic": "Sustainability",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An organization wants to reduce unnecessary compute use as part of its sustainability goals; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Always increase idle infrastructure"
        },
        {
          "id": "B",
          "text": "Ignore energy consumption"
        },
        {
          "id": "C",
          "text": "Duplicate workloads without purpose"
        },
        {
          "id": "D",
          "text": "Reduce the environmental impact of running workloads"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A team improves utilization and measures environmental impact.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-118",
      "domain": 4,
      "objective": "4.1",
      "topic": "Spot Instances",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A team runs fault-tolerant overnight batch jobs that can restart; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Include managed database backups automatically"
        },
        {
          "id": "B",
          "text": "Use spare EC2 capacity at discounted prices with possible interruption"
        },
        {
          "id": "C",
          "text": "Guarantee uninterrupted capacity for years"
        },
        {
          "id": "D",
          "text": "Provide a permanent dedicated rack"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Spot pricing is suitable for interruption-tolerant workloads.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-061",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM Identity Center",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a workforce sign-in solution helps organize account and application access?",
      "options": [
        {
          "id": "A",
          "text": "Manage S3 storage classes"
        },
        {
          "id": "B",
          "text": "Create private network subnets"
        },
        {
          "id": "C",
          "text": "Run JavaScript functions on events"
        },
        {
          "id": "D",
          "text": "Provide centralized workforce access to multiple AWS accounts"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A workforce sign-in solution helps organize account and application access.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-058",
      "domain": 2,
      "objective": "2.2",
      "topic": "Amazon GuardDuty",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A security team wants alerts about unusual API usage and known malicious IP activity; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Provision VPC route tables"
        },
        {
          "id": "B",
          "text": "Detect suspicious AWS account and workload activity"
        },
        {
          "id": "C",
          "text": "Run container orchestration"
        },
        {
          "id": "D",
          "text": "Archive objects indefinitely"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Threat detection analyzes AWS telemetry for malicious behavior.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-117",
      "domain": 4,
      "objective": "4.1",
      "topic": "Spot Instances",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: spot pricing is suitable for interruption-tolerant workloads?",
      "options": [
        {
          "id": "A",
          "text": "Use spare EC2 capacity at discounted prices with possible interruption"
        },
        {
          "id": "B",
          "text": "Include managed database backups automatically"
        },
        {
          "id": "C",
          "text": "Guarantee uninterrupted capacity for years"
        },
        {
          "id": "D",
          "text": "Provide a permanent dedicated rack"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Spot pricing is suitable for interruption-tolerant workloads.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-099",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon CloudFront",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a global CDN reduces latency for distributed users?",
      "options": [
        {
          "id": "A",
          "text": "Enforce IAM account membership"
        },
        {
          "id": "B",
          "text": "Cache and deliver content through distributed edge locations"
        },
        {
          "id": "C",
          "text": "Provision EBS disks"
        },
        {
          "id": "D",
          "text": "Manage database credentials"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "A global CDN reduces latency for distributed users.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-055",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Shield",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a network-facing service offers DDoS protection?",
      "options": [
        {
          "id": "A",
          "text": "Store encrypted files"
        },
        {
          "id": "B",
          "text": "Manage serverless containers"
        },
        {
          "id": "C",
          "text": "Help defend against DDoS attacks"
        },
        {
          "id": "D",
          "text": "Create billing dashboards"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A network-facing service offers DDoS protection.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-024",
      "domain": 1,
      "objective": "1.1",
      "topic": "Replatform",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An organization migrates a database to a compatible managed platform during transition; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Delete the application entirely"
        },
        {
          "id": "B",
          "text": "Require a complete rewrite"
        },
        {
          "id": "C",
          "text": "Make limited optimizations during migration"
        },
        {
          "id": "D",
          "text": "Retain everything on premises"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A team moves a workload and adopts some managed components.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-056",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Shield",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A media website experiences a large malicious traffic flood; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Manage serverless containers"
        },
        {
          "id": "B",
          "text": "Create billing dashboards"
        },
        {
          "id": "C",
          "text": "Help defend against DDoS attacks"
        },
        {
          "id": "D",
          "text": "Store encrypted files"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A network-facing service offers DDoS protection.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-060",
      "domain": 2,
      "objective": "2.2",
      "topic": "Amazon Inspector",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A developer needs continuous vulnerability findings for supported EC2 instances; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run managed SQL data warehouses"
        },
        {
          "id": "B",
          "text": "Provide global DNS records"
        },
        {
          "id": "C",
          "text": "Assess supported compute workloads for vulnerabilities"
        },
        {
          "id": "D",
          "text": "Publish mobile notifications"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Vulnerability management detects weaknesses in supported workloads.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-103",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon VPC",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: virtual private networking lets teams control subnets and routing?",
      "options": [
        {
          "id": "A",
          "text": "Create logically isolated networking environments in AWS"
        },
        {
          "id": "B",
          "text": "Publish subscriber notifications"
        },
        {
          "id": "C",
          "text": "Run data warehouse queries"
        },
        {
          "id": "D",
          "text": "Manage financial reports"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Virtual private networking lets teams control subnets and routing.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-120",
      "domain": 4,
      "objective": "4.1",
      "topic": "Cost allocation tags",
      "difficulty": "intermediate",
      "type": "single",
      "question": "Departments want separate cost reporting for shared cloud accounts; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Categorize AWS charges by business attributes"
        },
        {
          "id": "B",
          "text": "Run managed analytics queries"
        },
        {
          "id": "C",
          "text": "Increase Amazon EC2 CPU clocks"
        },
        {
          "id": "D",
          "text": "Control subnet ingress ports"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "Tags can help attribute spend to teams and projects.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-062",
      "domain": 2,
      "objective": "2.2",
      "topic": "IAM Identity Center",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company wants its employees to use a centrally managed sign-in portal across AWS accounts; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Run JavaScript functions on events"
        },
        {
          "id": "B",
          "text": "Manage S3 storage classes"
        },
        {
          "id": "C",
          "text": "Provide centralized workforce access to multiple AWS accounts"
        },
        {
          "id": "D",
          "text": "Create private network subnets"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A workforce sign-in solution helps organize account and application access.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-101",
      "domain": 3,
      "objective": "3.3",
      "topic": "Elastic Load Balancing",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: load balancing improves use of healthy targets and application resilience?",
      "options": [
        {
          "id": "A",
          "text": "Manage storage lifecycle policies"
        },
        {
          "id": "B",
          "text": "Issue compliance agreements"
        },
        {
          "id": "C",
          "text": "Calculate AWS budgets"
        },
        {
          "id": "D",
          "text": "Distribute incoming traffic across healthy targets"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "Load balancing improves use of healthy targets and application resilience.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-027",
      "domain": 1,
      "objective": "1.1",
      "topic": "Shared responsibility",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: security tasks are divided between a cloud provider and its customers?",
      "options": [
        {
          "id": "A",
          "text": "Customers maintain AWS data center buildings"
        },
        {
          "id": "B",
          "text": "Responsibility is determined by price only"
        },
        {
          "id": "C",
          "text": "AWS secures the cloud infrastructure and customers secure what they configure"
        },
        {
          "id": "D",
          "text": "AWS manages all customer data access policies"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "Security tasks are divided between a cloud provider and its customers.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-097",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon Route 53",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a managed DNS service routes domain requests?",
      "options": [
        {
          "id": "A",
          "text": "Run distributed message queues"
        },
        {
          "id": "B",
          "text": "Provision server disks"
        },
        {
          "id": "C",
          "text": "Provide scalable DNS resolution and routing policies"
        },
        {
          "id": "D",
          "text": "Manage database snapshots"
        }
      ],
      "correctAnswers": [
        "C"
      ],
      "explanation": "A managed DNS service routes domain requests.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-106",
      "domain": 3,
      "objective": "3.3",
      "topic": "AWS Direct Connect",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company needs a dedicated connection between its data center and AWS; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Offer browser caching worldwide"
        },
        {
          "id": "B",
          "text": "Generate threat detection alerts"
        },
        {
          "id": "C",
          "text": "Create SQL database schemas"
        },
        {
          "id": "D",
          "text": "Provide a dedicated network connection from premises to AWS"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A dedicated link can give more predictable private connectivity.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-026",
      "domain": 1,
      "objective": "1.1",
      "topic": "Refactor",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company splits a monolith into services to improve independent scaling; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Keep all technical dependencies unchanged"
        },
        {
          "id": "B",
          "text": "Redesign an application to take advantage of cloud-native capabilities"
        },
        {
          "id": "C",
          "text": "Remove the application from use"
        },
        {
          "id": "D",
          "text": "Only change the hosting address"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "An application architecture is substantially changed during migration.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-093",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon SNS",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a pub/sub service delivers messages to subscribers and endpoints?",
      "options": [
        {
          "id": "A",
          "text": "Host relational databases"
        },
        {
          "id": "B",
          "text": "Provide block storage for EC2"
        },
        {
          "id": "C",
          "text": "Create a public route table"
        },
        {
          "id": "D",
          "text": "Fan out notifications and messages to multiple subscribers"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A pub/sub service delivers messages to subscribers and endpoints.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-022",
      "domain": 1,
      "objective": "1.1",
      "topic": "Rehost",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A deadline forces a company to migrate its existing virtual machines without redesign; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Move an existing application with minimal changes"
        },
        {
          "id": "B",
          "text": "Replace it with a subscription product"
        },
        {
          "id": "C",
          "text": "Rebuild it completely as microservices"
        },
        {
          "id": "D",
          "text": "Permanently shut it down"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A workload is moved to cloud infrastructure with its architecture largely unchanged.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-094",
      "domain": 3,
      "objective": "3.3",
      "topic": "Amazon SNS",
      "difficulty": "intermediate",
      "type": "single",
      "question": "An order event needs to notify several downstream systems; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Fan out notifications and messages to multiple subscribers"
        },
        {
          "id": "B",
          "text": "Host relational databases"
        },
        {
          "id": "C",
          "text": "Create a public route table"
        },
        {
          "id": "D",
          "text": "Provide block storage for EC2"
        }
      ],
      "correctAnswers": [
        "A"
      ],
      "explanation": "A pub/sub service delivers messages to subscribers and endpoints.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-064",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS Organizations SCP",
      "difficulty": "intermediate",
      "type": "single",
      "question": "A company needs an organization-wide restriction on certain AWS actions; which option best meets this need?",
      "options": [
        {
          "id": "A",
          "text": "Grant an IAM user every permission directly"
        },
        {
          "id": "B",
          "text": "Set permission guardrails across organization accounts"
        },
        {
          "id": "C",
          "text": "Cache web assets worldwide"
        },
        {
          "id": "D",
          "text": "Resize EBS volumes automatically"
        }
      ],
      "correctAnswers": [
        "B"
      ],
      "explanation": "Service control policies establish limits on permissions in member accounts.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-053",
      "domain": 2,
      "objective": "2.2",
      "topic": "AWS WAF",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a service evaluates web request rules to protect applications?",
      "options": [
        {
          "id": "A",
          "text": "Run SQL analytics on S3"
        },
        {
          "id": "B",
          "text": "Calculate discounted compute prices"
        },
        {
          "id": "C",
          "text": "Provide EBS block storage"
        },
        {
          "id": "D",
          "text": "Filter malicious HTTP and HTTPS requests"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A service evaluates web request rules to protect applications.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    },
    {
      "id": "PT-021",
      "domain": 1,
      "objective": "1.1",
      "topic": "Rehost",
      "difficulty": "beginner",
      "type": "single",
      "question": "Which choice best describes this cloud concept or AWS capability: a workload is moved to cloud infrastructure with its architecture largely unchanged?",
      "options": [
        {
          "id": "A",
          "text": "Replace it with a subscription product"
        },
        {
          "id": "B",
          "text": "Rebuild it completely as microservices"
        },
        {
          "id": "C",
          "text": "Permanently shut it down"
        },
        {
          "id": "D",
          "text": "Move an existing application with minimal changes"
        }
      ],
      "correctAnswers": [
        "D"
      ],
      "explanation": "A workload is moved to cloud infrastructure with its architecture largely unchanged.",
      "points": 100,
      "bank": "practice_tests",
      "reviewStatus": "draft-needs-technical-review"
    }
  ]
};
