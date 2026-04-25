# Human-Agent Coworking Canvas — spec.md

## 1. Product Thesis

The product is a blank spatial workspace where humans and AI agents cowork by creating, selecting, editing, arranging, expanding, and building on shared artifacts.

Unlike a normal AI chat, where collaboration happens through a linear transcript, this product lets collaboration happen through objects in a shared space. The human can point at things, group things, move things, and delegate work from specific artifacts. The agent can respond not only with text, but by creating, modifying, organizing, and expanding the workspace itself.

The core promise:

> A blank canvas where humans and agents cowork by manipulating shared objects, not just exchanging messages.

The product should feel less like “talking to a chatbot” and more like “working with an AI coworker at the same whiteboard.”

---

## 2. Core Differentiation

### 2.1 The problem with regular AI chat

Regular AI chat is powerful, but its interface is fundamentally linear.

A user can ask ChatGPT to create a study guide, PRD, research map, startup plan, essay outline, or task list. The model can often generate high-quality content.

However, chat struggles when the work becomes:

* Nonlinear.
* Multi-artifact.
* Iterative.
* Review-heavy.
* Context-specific.
* Spatial or comparative.
* Built from many pieces that need to be selected, grouped, revised, and recombined.

In chat, the user often has to describe context verbally:

> Use the second paragraph from earlier, the quiz you made, and the section about refractory periods to create a review drill.

In a spatial coworking canvas, the user can simply select those objects and say:

> Turn these into a review drill.

The core difference is not that the AI is smarter. The difference is that the medium of collaboration is better for ongoing, object-based work.

### 2.2 What this product does differently

This product gives both the human and the agent access to the same workspace objects.

Humans can:

* Create cards, docs, chats, tasks, and files.
* Select one or many objects.
* Move objects around.
* Group related objects.
* Ask the agent to work on a specific object or selection.
* Review, edit, approve, reject, or expand agent-created work.

Agents can:

* Create new cards.
* Create new docs.
* Create new chats.
* Create task lists.
* Expand an existing object into more objects.
* Group or reorganize messy objects.
* Suggest edits to existing artifacts.
* Create follow-up questions.
* Create local chats for subtopics.
* Summarize or synthesize selected objects.
* Turn selected objects into a new artifact.

The key difference:

> ChatGPT gives you a response. This product changes the workspace with you.

### 2.3 The product’s litmus test

The main litmus test is not whether the agent can work while the user is away.

The main litmus test is:

> Can the human and agent both point at, create, edit, arrange, expand, and build on the same objects in a shared space?

A feature belongs in the product if it makes the agent feel like it is working in the room with the human, not merely replying to the human.

---

## 3. Product Principles

### 3.1 Blank canvas first

The product should not be locked into one vertical like product management, learning, research, writing, or startup planning.

Those are use cases. The product is the general coworking environment.

The user should be able to use the same canvas for:

* Learning.
* Research.
* Product planning.
* Startup ideation.
* Writing.
* Studying.
* Code planning.
* Decision-making.
* Personal knowledge work.

### 3.2 Collaboration happens through objects

The product should prioritize object-level interaction over pure chat interaction.

The user should be able to select any object or group of objects and delegate work from that selection.

Examples:

* Select five notes → “Organize these.”
* Select three concepts → “Quiz me on these.”
* Select messy brainstorm → “Find the strongest themes.”
* Select draft + feedback → “Revise this.”
* Select source cards → “Make a synthesis.”
* Select product idea + competitor cards → “Find differentiation.”

This is the core interaction that makes the canvas valuable.

### 3.3 Agents are coworkers inside the space

Agents should not feel trapped inside a chat box.

The agent should be able to use the canvas as its medium of work:

* Create artifacts.
* Rearrange or suggest organization.
* Build on human-created artifacts.
* Create follow-up work areas.
* Leave questions directly next to relevant artifacts.
* Expand vague artifacts into more useful structures.

The agent does not need to be explicitly configured as a named “research agent,” “writer agent,” or “critic agent.” The user delegates work, and the system decides how to carry it out.

### 3.4 Structure should emerge, not be forced

The MVP should not require rigid node types or semantic edge types.

The canvas can contain flexible objects: cards, docs, chats, task lists, and files. The structure emerges from how humans and agents place, group, edit, and build on those objects.

Internally, the system may maintain metadata, but the user should not need to think in schemas.

### 3.5 The canvas should reduce prompting burden

The product should let users point instead of over-explaining.

Bad:

> Take the third idea you made earlier, combine it with the objections from the previous response, ignore the second bullet, and turn it into a plan.

Good:

> User selects the relevant cards and says: “Turn these into a plan.”

The canvas should make context selection visual, fast, and precise.

---

## 4. Core Concepts

### 4.1 Space

A Space is a persistent project room.

Examples:

* “Learn action potentials for psych exam.”
* “Plan agent coworking startup idea.”
* “Research robotics infrastructure market.”
* “Write esports unionization paper.”
* “Figure out what product feature to build next.”

A Space contains all related artifacts, chats, files, agent actions, and review states.

### 4.2 Element

An Element is any object in the workspace.

Initial element types should be simple:

* Card.
* Doc.
* Chat.
* Task list.
* File.

Elements are not meant to be rigid database objects exposed to the user. They are flexible pieces of work.

### 4.3 Card

A Card is a lightweight text object.

Used for:

* Notes.
* Questions.
* Ideas.
* Summaries.
* Concepts.
* Decisions.
* Claims.
* Small pieces of generated work.

Cards are the default object for small thoughts or atomic artifacts.

### 4.4 Doc

A Doc is a longer editable artifact.

Used for:

* Drafts.
* Study guides.
* Research memos.
* Product specs.
* Essays.
* Plans.
* Strategy documents.

Docs are for artifacts that need more structure than a card.

### 4.5 Chat Element

A Chat Element is a localized conversation inside the canvas.

A workspace may have a main chat, but agents and humans can also create local chats for subtopics.

Examples:

* “Quiz me on refractory periods.”
* “Differentiate from ChatGPT and LMCanvas.”
* “Revise thesis statement.”
* “Explore MVP scope.”
* “Resolve this contradiction.”

A chat element is useful when a topic deserves repeated back-and-forth without polluting the main workspace conversation.

### 4.6 Task List

A Task List is a simple checklist or grouped list of next actions.

Used for:

* Study steps.
* Writing tasks.
* Research tasks.
* Product tasks.
* Agent-created next steps.
* Human review steps.

### 4.7 File

A File is uploaded source material.

Used for:

* PDFs.
* Screenshots.
* Transcripts.
* Notes.
* Slides.
* CSVs or structured data in later versions.

### 4.8 Selection

Selection is a core primitive.

The user can select one or multiple elements and ask the agent to act on them.

Examples:

* Select one confusing card → “Explain this more simply.”
* Select ten messy notes → “Organize these into themes.”
* Select a doc and three feedback cards → “Revise the doc using this feedback.”
* Select a cluster → “Create a summary card.”
* Select a study guide → “Generate a quiz chat from this.”

Selection replaces a lot of prompt engineering.

### 4.9 Delegation

Delegation is the act of asking the agent to do work on selected objects or the current space.

Common delegation commands:

* Expand this.
* Organize these.
* Summarize this cluster.
* Turn this into a plan.
* Turn this into tasks.
* Create a quiz from this.
* Create a follow-up chat.
* Find gaps.
* Compare these.
* Merge these.
* Revise this with that feedback.
* Create next steps.

Delegation should produce workspace changes, not only a chat response.

### 4.10 Agent Mutation

Agent Mutation means the agent changes the workspace.

Examples:

* Creates a card.
* Creates a doc.
* Creates a chat.
* Creates a task list.
* Updates an agent-created doc.
* Suggests edits to a human-created doc.
* Groups selected objects.
* Adds a summary card next to a cluster.
* Creates follow-up questions.

Agent mutation is the main thing that separates this product from chat.

---

## 5. Primary User Experience

### 5.1 Start a space

The user opens a blank canvas.

The first prompt should be simple:

> What are we working on?

The user can:

* Type a goal.
* Paste notes.
* Upload files.
* Create cards manually.
* Start from a blank canvas.

Examples:

> I need to learn action potentials for my psychology exam.

> I want to develop my idea for a human-agent coworking canvas.

> Help me figure out what feature we should build next from these interviews.

### 5.2 Agent creates an initial workspace

The agent can respond by creating useful objects on the canvas.

For learning:

* Big Picture card.
* Core Concepts cluster.
* Visual Timeline card.
* Practice Questions chat.
* Common Mistakes card.
* Review Plan card.

For startup ideation:

* Current Thesis card.
* Target Users card.
* Competitors card.
* Differentiation chat.
* MVP Scope doc.
* Risks card.
* Next Actions task list.

For product planning:

* Customer Evidence cards.
* Pain Themes cards.
* Opportunity Areas cards.
* Recommended Feature doc.
* Decisions Needed card.
* Engineering Handoff task list.

The agent should not simply paste a giant answer. It should create a useful working environment.

### 5.3 Human manipulates the workspace

The human can:

* Move objects.
* Edit cards.
* Write docs.
* Create chats.
* Delete unnecessary artifacts.
* Group related objects spatially.
* Select objects and delegate work.

The user should feel like they are working at a whiteboard, not inside a form.

### 5.4 Agent manipulates the workspace back

The agent can:

* Expand selected objects.
* Create supporting cards.
* Create a local chat.
* Turn messy notes into a structured cluster.
* Add a summary card.
* Create tasks from a doc.
* Create a quiz from study material.
* Turn feedback into a revised draft.

The agent’s actions should be visible as changes in the workspace.

### 5.5 Human reviews and redirects

The user can inspect agent-created work and decide what to do next.

Actions:

* Approve.
* Reject.
* Edit.
* Ask for expansion.
* Ask for simplification.
* Ask for another version.
* Turn an artifact into a new chat.
* Turn a cluster into a doc.
* Turn a doc into tasks.

The product should make the user feel like a collaborator and reviewer, not just a prompt writer.

---

## 6. MVP Scope

### 6.1 MVP Goal

Build a prototype of a human-agent coworking canvas where:

1. A user can create a blank space.
2. A user can add and manipulate simple elements.
3. A user can select one or more elements.
4. A user can delegate work based on selected elements.
5. The agent can create new cards, docs, chats, and task lists.
6. The agent can expand and organize workspace objects.
7. The user can review and continue working from agent-created artifacts.

The MVP should prove this core loop:

> Human manipulates objects → human delegates from objects → agent manipulates objects back → workspace evolves.

### 6.2 MVP Element Types

Keep the initial element set small:

#### Card

Small text artifact.

#### Doc

Longer editable text artifact.

#### Chat

Persistent local conversation element.

#### Task List

Checklist or grouped action list.

#### File

Uploaded source material.

### 6.3 MVP Agent Actions

The agent should be able to:

* Create cards.
* Create docs.
* Create chat elements.
* Create task lists.
* Update agent-created elements.
* Suggest updates to human-created elements.
* Expand a selected element into multiple related elements.
* Organize selected elements into a cleaner structure.
* Summarize selected elements.
* Merge selected elements into a doc/card.
* Create a local chat from selected elements.
* Ask follow-up questions.

### 6.4 MVP Human Actions

The human should be able to:

* Create a space.
* Create/edit/delete cards.
* Create/edit/delete docs.
* Create chats.
* Upload files or paste context.
* Move objects around the canvas.
* Select one or multiple elements.
* Delegate work from selected elements.
* Review generated elements.
* Approve/reject generated elements.
* Ask the agent to expand an element.
* Ask the agent to reorganize a cluster.

### 6.5 MVP Activity Awareness

The product should show what the agent changed.

Minimum viable version:

* Newly created objects are visually marked.
* Agent-created objects show attribution.
* A simple activity feed lists recent changes.

Async return briefs can be added later, but they are not the central differentiator.

---

## 7. Key Product Interactions

### 7.1 Select objects → delegate

This is the most important interaction.

Examples:

```text
User selects:
- Depolarization card
- Repolarization card
- Refractory period card

User says:
"Quiz me on these."

Agent creates:
- Quiz Chat
- Practice Questions card
- Common Mistakes card
```

```text
User selects:
- Rough startup idea card
- Competitor notes card
- Target users card

User says:
"Find the strongest differentiation."

Agent creates:
- Differentiation doc
- Risks card
- Positioning options card
- Follow-up chat
```

### 7.2 Expand this

Any element should have an “Expand” action.

Examples:

* Expand a vague idea into use cases, risks, target users, and next steps.
* Expand a concept into explanation, examples, quiz questions, and common mistakes.
* Expand a source into key claims, quotes, contradictions, and open questions.
* Expand a task into subtasks, blockers, and acceptance criteria.

### 7.3 Organize these

The agent should be able to organize messy selected cards.

Example:

```text
User selects 20 messy notes.
User says: "Organize these."

Agent creates:
- Theme cluster 1
- Theme cluster 2
- Theme cluster 3
- Summary card
- Open questions card
```

The agent may move cards spatially or create new grouping cards.

### 7.4 Create local chat

The user or agent can create a local chat for a specific subtopic.

Example:

```text
Agent sees that "absolute vs relative refractory period" is confusing.
Agent creates:
- Chat: Absolute vs Relative Refractory Period
```

This local chat can reference nearby or selected objects.

### 7.5 Turn cluster into artifact

The user can select a cluster and ask the agent to create a polished artifact.

Examples:

* Cards → study guide.
* Notes → research memo.
* Feedback → revised draft.
* Ideas → startup one-pager.
* Requirements → task list.

### 7.6 Agent-created workspace scaffolds

From one initial goal, the agent can create a useful initial canvas.

Example:

```text
Input:
"I need to learn action potentials."

Generated workspace:
- Big Picture
- Core Concepts
- Timeline
- Common Confusions
- Quiz Chat
- Review Plan
```

The scaffold should be useful but not overwhelming.

---

## 8. Example Workflows

### 8.1 Learning Workflow

User starts with:

> I need to learn action potentials for my psychology exam.

Agent creates:

```text
Learning Space: Action Potentials

├── Big Picture
├── Core Concepts
│   ├── Resting potential
│   ├── Depolarization
│   ├── Repolarization
│   ├── Hyperpolarization
│   ├── Absolute refractory period
│   └── Relative refractory period
├── Visual Timeline
├── Common Confusions
├── Practice Questions
├── Quiz Chat
└── Review Plan
```

Then the user selects:

* Absolute Refractory Period.
* Relative Refractory Period.
* Common Confusions.

And says:

> Drill me on these.

Agent creates:

* Focused Quiz Chat.
* Mistakes card.
* Simplified Explanation card.

### 8.2 Startup Ideation Workflow

User starts with:

> I want to build a human-agent coworking canvas.

Agent creates:

```text
Startup Space

├── Current Thesis
├── Target Users
├── Use Cases
├── Competitors
├── Differentiation
├── MVP Demo
├── Risks
├── Landing Page Draft
└── Next Actions
```

User selects:

* Current Thesis.
* Competitors.
* Differentiation.

And says:

> Make this feel less like ChatGPT with a canvas.

Agent creates:

* Stronger Wedge card.
* Product Principles doc.
* Comparison card.
* Follow-up chat: “Object-level delegation.”

### 8.3 Product Planning Workflow

User starts with:

> Help me figure out what feature we should build next from these interviews and usage notes.

Agent creates:

```text
Product Planning Space

├── Customer Evidence
├── Pain Themes
├── Opportunity Areas
├── Recommended Feature
├── Draft Spec
├── UX Flow
├── Engineering Tasks
└── Decisions Needed
```

This can act like a PRD replacement, but it is only one use case of the broader coworking canvas.

The important thing is not that the product generates a PRD. The important thing is that the human and agent can continue manipulating the pieces that normally get buried inside a PRD.

### 8.4 Research Workflow

User starts with:

> Help me research world model infrastructure for robotics startups.

Agent creates:

```text
Research Space

├── Research Questions
├── Source Bank
├── Key Claims
├── Market Map
├── Technical Concepts
├── Open Problems
├── Startup Ideas
├── Contradictions
└── Synthesis Memo
```

User selects:

* Open Problems.
* Startup Ideas.
* Market Map.

And says:

> Find the most promising wedge.

Agent creates:

* Ranked Opportunities card.
* Skeptical Objections card.
* Next Research Questions chat.

---

## 9. Key Product Moments

### 9.1 “The AI picked up the marker”

The user gives a rough goal and sees the agent create a useful workspace structure.

This is the first wow moment.

### 9.2 “I can point instead of prompt”

The user selects objects and delegates work without needing to verbally reconstruct context.

This is the main usability advantage over chat.

### 9.3 “The agent created a useful subspace”

The agent creates a local chat, cluster, doc, or task list because a topic deserves its own working area.

This shows the agent is not trapped in the transcript.

### 9.4 “The workspace became easier to understand”

The agent reorganizes messy notes into a clearer arrangement.

This shows the value of agentic organization.

### 9.5 “The human and agent build on each other”

The human makes a card. The agent expands it. The human edits the expansion. The agent turns the edited cluster into a doc. The human reviews the doc. The agent creates a task list from it.

This is the coworking loop.

---

## 10. Non-Goals for MVP

The MVP should not try to solve everything.

Non-goals:

* Full semantic graph system.
* Complex typed nodes and typed edges.
* Advanced multi-agent orchestration UI.
* User-defined agent personas.
* Full multiplayer collaboration.
* Deep integrations with Jira, Linear, Notion, GitHub, Figma, or Google Drive.
* Fully autonomous agents that make high-stakes changes without review.
* Complex permissions system.
* Perfect spatial auto-layout.
* Production-grade background execution for long-running jobs.

The MVP should focus on proving the core interaction:

> Human and agent manipulate the same workspace objects together.

---

## 11. Suggested MVP Architecture

### 11.1 Frontend

Recommended stack:

* Next.js.
* React.
* TypeScript.
* Tailwind.
* React Flow or tldraw-style canvas layer.
* Zustand or similar state management.

Main frontend surfaces:

* Space dashboard.
* Canvas view.
* Element inspector/sidebar.
* Main workspace chat.
* Local chat elements.
* Activity feed.

### 11.2 Backend

Recommended stack:

* Node/Next.js API routes or Python/FastAPI.
* PostgreSQL.
* Prisma or Drizzle if using TypeScript.
* Background job queue later.
* Object storage for uploads.

Backend responsibilities:

* Store spaces.
* Store elements.
* Store element positions.
* Store selected element context.
* Store chat messages.
* Store agent actions.
* Store activity events.
* Store generated changes.
* Handle file uploads.
* Run LLM calls.

### 11.3 Agent Runtime

The agent runtime should treat the workspace as editable state.

The agent receives:

* User delegation.
* Selected elements.
* Relevant workspace context.
* Recent activity.
* Available actions.
* Permission constraints.

The agent should output structured workspace actions, not only prose.

Example action schema:

```json
{
  "summary": "I created a focused quiz area for the selected concepts.",
  "actions": [
    {
      "type": "create_card",
      "title": "Common Mistakes",
      "content": "The biggest confusion is mixing up absolute and relative refractory periods.",
      "position": { "x": 100, "y": 200 }
    },
    {
      "type": "create_chat",
      "title": "Quiz: Refractory Periods",
      "initial_message": "I’ll ask you questions focused on the selected concept cards.",
      "position": { "x": 600, "y": 200 }
    },
    {
      "type": "create_task_list",
      "title": "Review Steps",
      "items": [
        "Explain absolute refractory period in your own words",
        "Compare it to relative refractory period",
        "Answer 5 quiz questions"
      ],
      "position": { "x": 100, "y": 600 }
    }
  ],
  "questions_for_human": [],
  "recommended_next_action": "Start the quiz chat."
}
```

### 11.4 Activity Event Model

Every agent mutation should create an activity event.

Examples:

* element_created.
* element_updated.
* chat_created.
* task_list_created.
* group_created.
* question_asked.
* review_requested.

Activity is not the main product, but it helps users understand what changed.

---

## 12. Data Model Draft

This is internal storage, not a visible schema the user has to understand.

### 12.1 Space

```ts
type Space = {
  id: string;
  title: string;
  description?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
};
```

### 12.2 Element

```ts
type Element = {
  id: string;
  spaceId: string;
  kind: "card" | "doc" | "chat" | "task_list" | "file";
  title: string;
  content?: string;
  position: { x: number; y: number };
  size?: { width: number; height: number };
  createdBy: "human" | "agent";
  createdAt: Date;
  updatedAt: Date;
  status?: "draft" | "ready_for_review" | "approved" | "rejected" | "blocked";
  metadata?: Record<string, unknown>;
};
```

### 12.3 Selection Context

```ts
type SelectionContext = {
  selectedElementIds: string[];
  activeSpaceId: string;
  activeChatElementId?: string;
};
```

### 12.4 Chat Message

```ts
type ChatMessage = {
  id: string;
  chatElementId: string;
  role: "human" | "agent" | "system";
  content: string;
  createdAt: Date;
};
```

### 12.5 Agent Action

```ts
type AgentAction = {
  id: string;
  spaceId: string;
  actionType:
    | "create_card"
    | "create_doc"
    | "create_chat"
    | "create_task_list"
    | "update_element"
    | "suggest_edit"
    | "move_element"
    | "group_elements";
  inputElementIds: string[];
  outputElementIds: string[];
  summary: string;
  createdAt: Date;
};
```

### 12.6 Activity Event

```ts
type ActivityEvent = {
  id: string;
  spaceId: string;
  agentActionId?: string;
  type:
    | "element_created"
    | "element_updated"
    | "chat_created"
    | "task_list_created"
    | "group_created"
    | "question_asked"
    | "review_requested";
  elementId?: string;
  description: string;
  createdAt: Date;
};
```

---

## 13. UX Requirements

### 13.1 Canvas

The canvas should support:

* Creating elements.
* Moving elements.
* Selecting one or multiple elements.
* Opening element details.
* Delegating selected elements to the agent.
* Showing agent-created elements distinctly but subtly.
* Showing recently changed elements.

### 13.2 Element Inspector

When an element is selected, the user should be able to:

* Edit title.
* Edit content.
* Ask AI to expand it.
* Ask AI to simplify it.
* Ask AI to create related elements.
* Mark approved/rejected.
* See whether it was created by human or agent.

### 13.3 Main Workspace Chat

Each space should have a main chat for talking to the workspace.

The main chat should understand:

* The overall space.
* The current selection.
* Recent agent actions.
* The user’s current intent.

It should be able to create and update workspace elements.

### 13.4 Local Chat Elements

Chat elements inside the canvas should support focused discussion.

They should be useful for:

* Subtopics.
* Review threads.
* Focused tutoring.
* Focused planning.
* Resolving contradictions.
* Iterating on one artifact.

### 13.5 Activity Feed

The activity feed should show recent workspace changes.

Examples:

* Agent created “Common Mistakes.”
* Agent updated “Review Plan.”
* Agent opened “Quiz Chat.”
* Agent grouped 8 notes into 3 themes.

### 13.6 Contextual Commands

The UI should make object-level delegation easy.

Possible commands:

* Expand.
* Organize.
* Summarize.
* Merge.
* Compare.
* Quiz me.
* Make tasks.
* Make doc.
* Make chat.
* Find gaps.
* Revise.

These should be available from selection context menus, not only through typed prompts.

---

## 14. Agent Behavior Requirements

### 14.1 The agent should create structure, not just text

When the user delegates work, the agent should prefer producing workspace changes over a single long response.

Bad:

> Here is a giant answer with 12 sections.

Good:

> I created a focused study area with 5 cards, 1 quiz chat, and a review plan.

### 14.2 The agent should preserve human control

The agent should not silently overwrite human-created content.

MVP rule:

* Agent can freely edit agent-created artifacts.
* Agent can suggest edits to human-created artifacts.
* Human approval required before modifying human-created artifacts directly.

### 14.3 The agent should avoid canvas spam

The agent should not create too many elements at once.

MVP limits:

* Default max new elements per delegation: 8–12.
* Ask before creating more than the limit.
* Group large outputs into docs instead of many tiny cards.

### 14.4 The agent should use selected context precisely

When the user selects objects, the agent should treat those objects as the primary context.

It should not overuse unrelated workspace context unless necessary.

### 14.5 The agent should create useful local chats

The agent should create a chat element when:

* A topic needs focused back-and-forth.
* A quiz or tutoring interaction is useful.
* A decision requires discussion.
* A subproblem is too large for one card.

### 14.6 The agent should make changes explainable

When the agent creates or modifies elements, it should provide a short explanation of what it did.

Example:

> I grouped these notes into three themes because they were all about onboarding, trust, and workflow friction.

---

## 15. Safety and Control Requirements

### 15.1 Undo

Users should be able to undo or revert agent-created changes.

MVP acceptable version:

* Delete all elements created by the last agent action.
* Restore previous versions of edited agent-created docs.

### 15.2 Attribution

Every generated element should show whether it was created by a human or agent.

### 15.3 Suggested edits for human-created content

Agent should suggest changes to human-created elements before applying them.

### 15.4 Mutation limits

The user should be able to set simple limits:

* Maximum cards to create.
* Whether the agent can create chats.
* Whether the agent can move elements.
* Whether the agent can edit existing elements.

---

## 16. Success Metrics

### 16.1 Activation Metrics

* User creates first space.
* User creates or uploads first element.
* User selects elements and delegates first task.
* Agent creates first workspace artifact.
* User reviews or edits an agent-created artifact.

### 16.2 Engagement Metrics

* Number of object-level delegations per space.
* Number of selected-element delegations.
* Number of agent-created artifacts reviewed.
* Number of local chats created.
* Number of times users use “expand,” “organize,” or “turn into.”

### 16.3 Value Metrics

* Percent of users who say pointing/selecting was easier than prompting.
* Percent of users who continue working from agent-created objects.
* Number of artifacts approved, edited, or reused.
* Number of times users delegate follow-up work from an agent-created artifact.

### 16.4 Retention Signals

* Weekly active spaces.
* Repeat delegation rate.
* Reopened workspaces.
* Long-running spaces with multiple human-agent iterations.

---

## 17. MVP Demo Script

### Demo 1: Learning

1. User opens blank canvas.
2. User types: “I need to learn action potentials for my psychology exam.”
3. Agent creates:

   * Big Picture card.
   * Core Concepts cluster.
   * Visual Timeline card.
   * Practice Questions chat.
   * Common Mistakes card.
   * Review Plan card.
4. User selects Absolute Refractory and Relative Refractory cards.
5. User says: “Quiz me on these.”
6. Agent creates a focused quiz chat and mistakes tracker.
7. User answers quiz questions.
8. Agent updates the mistakes tracker and creates a simplified explanation card.

### Demo 2: Startup Ideation

1. User opens blank canvas.
2. User types: “I want to build a human-agent coworking space.”
3. Agent creates:

   * Current Thesis.
   * Use Cases.
   * Differentiation.
   * MVP Scope.
   * Risks.
   * Next Actions.
4. User selects Current Thesis, Differentiation, and Risks.
5. User says: “Make this less like ChatGPT with a canvas.”
6. Agent creates:

   * Stronger Wedge card.
   * Object-Level Delegation doc.
   * Comparison card.
   * Local chat about the core differentiator.

### Demo 3: Product Planning

1. User uploads interview notes and product usage summary.
2. User types: “Figure out what we should build next.”
3. Agent creates:

   * Pain Themes.
   * Opportunity Areas.
   * Recommended Feature.
   * Draft Spec.
   * Engineering Handoff.
   * Decisions Needed.
4. User selects Recommended Feature and Engineering Handoff.
5. User says: “Turn this into tasks for a coding agent.”
6. Agent creates implementation task cards and a coding-agent prompt doc.

---

## 18. Open Questions

### Product

* How blank should the blank canvas be before it becomes intimidating?
* Should the product start with templates or pure blank spaces?
* What is the best first wedge: learning, startup ideation, research, or product planning?
* Should agents be visible as entities, or only visible through actions?
* Should agent-created structure be applied immediately or previewed first?

### UX

* How should agent-created elements visually differ from human-created elements?
* How should users prevent canvas clutter?
* How should local chats behave visually?
* Should local chats float on the canvas or open in a side panel?
* How should the user select context quickly?
* How should the agent show it is currently working on selected objects?

### Technical

* How much surrounding workspace context should be passed into each agent call?
* How should the agent select relevant nearby elements?
* How should object selection be serialized for the model?
* How should undo/revert work for agent mutations?
* How should uploaded files be chunked and retrieved?
* How should agent-generated layout positions be calculated?

---

## 19. Build Order

### Phase 1: Static Canvas + Manual Elements

* Create spaces.
* Add cards/docs/chats manually.
* Move elements around.
* Select one or multiple elements.
* Persist workspace state.

### Phase 2: Basic Object-Level Delegation

* User selects elements.
* User gives delegation prompt.
* Agent receives selected element context.
* Agent returns structured actions.
* System creates cards/docs/task lists from actions.

### Phase 3: Agent-Created Chats

* Agent can create local chat elements.
* User can chat inside local chats.
* Local chats can reference selected or nearby objects.

### Phase 4: Organize and Expand Actions

* Add command menu actions:

  * Expand.
  * Organize.
  * Summarize.
  * Merge.
  * Compare.
  * Turn into tasks.
  * Turn into doc.
  * Create quiz.

### Phase 5: Review and Undo

* Add approve/reject flow.
* Add undo last agent action.
* Add activity feed.
* Add suggested edits for human-created content.

### Phase 6: Async and Persistence Enhancements

* Add background jobs.
* Add return summaries.
* Add notifications.
* Add longer-running agent tasks.

Async is useful, but it should come after the core coworking interaction is proven.

---

## 20. Final Product Statement

A human-agent coworking canvas.

Start with any goal, question, file, or idea. Humans and AI agents work together in the same space by creating, selecting, editing, arranging, and expanding shared artifacts.

The agent is not trapped in chat. It can pick up the marker and work on the canvas with you.
