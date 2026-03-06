import { useState, useRef, useEffect } from 'react';

// ── Session data with time slots ──────────────────────────────────────────────

const sessions = [
  // FOUNDATIONS
  { id: 'f1', title: 'Forecasting Basics: Predicting for Months, Weeks, Days, and Intervals', speaker: 'Penny Reynolds', day: 'Mon', slot: '10:45-12:00', cat: 'foundations', tags: ['forecasting', 'fundamentals'], level: 1 },
  { id: 'f2', title: 'Essentials of Staffing: Models and Calculations for Contact Center Staff', speaker: 'Penny Reynolds', day: 'Mon', slot: '1:30-2:45', cat: 'foundations', tags: ['staffing', 'erlang', 'fundamentals'], level: 1 },
  { id: 'f3', title: 'Staffing Tradeoffs: Achieving a Balance of Service, Occupancy, and Cost', speaker: 'Penny Reynolds', day: 'Mon', slot: '3:15-4:30', cat: 'foundations', tags: ['staffing', 'service-level', 'cost'], level: 1 },
  { id: 'f4', title: 'Scheduling Strategies: Definitions and Decisions for Successful Schedules', speaker: 'Penny Reynolds', day: 'Tue', slot: '9:15-10:30', cat: 'foundations', tags: ['scheduling', 'fundamentals'], level: 1 },
  { id: 'f5', title: 'Managing Schedule Adherence: Creating an In-Place and On-Time Culture', speaker: 'Penny Reynolds', day: 'Tue', slot: '10:45-12:00', cat: 'foundations', tags: ['adherence', 'culture', 'management'], level: 1 },
  { id: 'f6', title: 'Managing Daily Service: An Intra-Day Plan to Keep Staffing and Service on Track', speaker: 'Penny Reynolds', day: 'Tue', slot: '1:30-2:45', cat: 'foundations', tags: ['real-time', 'intraday', 'management'], level: 1 },
  { id: 'f7', title: 'Signs of Success: Metrics and Measures of WFM Performance', speaker: 'Penny Reynolds', day: 'Tue', slot: '3:15-4:30', cat: 'foundations', tags: ['metrics', 'kpi', 'performance'], level: 1 },
  { id: 'f8', title: 'WFM \u2013 The Foundation: Why Every Business Needs Strong Workforce Management', speaker: 'Juanita Coley, Solid Rock Consulting', day: 'Mon', slot: '10:45-12:00', cat: 'foundations', tags: ['fundamentals', 'strategy', 'leadership'], level: 1 },
  { id: 'f9', title: 'Workforce Management Certification Workshop (CWPP)', speaker: 'Holcombe & Baxter', day: 'Tue', slot: '9:15-12:00', cat: 'foundations', tags: ['certification', 'career'], level: 1 },
  { id: 'f10', title: 'Workforce Management Certification Practice Bee', speaker: 'Holcombe & Baxter', day: 'Tue', slot: '1:30-2:45', cat: 'foundations', tags: ['certification', 'career'], level: 1 },

  // OPERATIONAL
  { id: 'o1', title: 'Implementing Back Office Short-Term Forecasting & Task-Based Scheduling', speaker: 'Denman & Castro, Progressive Insurance', day: 'Mon', slot: '10:45-12:00', cat: 'operational', tags: ['back-office', 'forecasting', 'scheduling'], level: 2 },
  { id: 'o2', title: 'Back Office Task-Based Scheduling and Short-Term Forecasting', speaker: 'LaValliere & Castro, Progressive Insurance', day: 'Tue', slot: '10:45-12:00', cat: 'operational', tags: ['back-office', 'scheduling', 'forecasting'], level: 2 },
  { id: 'o3', title: 'Beyond the Contact Center: Expanding WFM into Middle and Back Office', speaker: 'Nathan Stearns, NiCE', day: 'Mon', slot: '1:30-2:45', cat: 'operational', tags: ['back-office', 'expansion', 'technology'], level: 2 },
  { id: 'o4', title: 'To the Back Office and Beyond with Workforce Management', speaker: 'Panel: Dobson, Fetters, Lanier', day: 'Mon', slot: '3:15-4:30', cat: 'operational', tags: ['back-office', 'panel'], level: 2 },
  { id: 'o5', title: 'Spilling the Beans: Brewing the Perfect Shrinkage Strategy', speaker: 'Marshall Lee, Human Numbers', day: 'Tue', slot: '10:45-12:00', cat: 'operational', tags: ['shrinkage', 'staffing', 'planning'], level: 2 },
  { id: 'o6', title: 'WFM Live Lab: Fix Any Day in 30 Minutes', speaker: 'Kevin Zimmerman, Jim Moran & Associates', day: 'Tue', slot: '1:30-2:45', cat: 'operational', tags: ['real-time', 'intraday', 'hands-on'], level: 2 },
  { id: 'o7', title: 'Schedule Adherence Tips in a Virtual Environment', speaker: 'Stephanie Parker, Gant Travel', day: 'Wed', slot: '9:15-10:30', cat: 'operational', tags: ['adherence', 'remote', 'hybrid'], level: 2 },
  { id: 'o8', title: 'Best Practices in Schedule Creativity', speaker: 'Panel: Holcombe, Thomas, Muzillo', day: 'Wed', slot: '10:45-12:00', cat: 'operational', tags: ['scheduling', 'flexibility', 'panel'], level: 2 },
  { id: 'o9', title: 'Build It Live \u2013 Capacity Planning: How to Learn to Love the Process', speaker: 'Adrien Seldon, Seldon Solutions', day: 'Tue', slot: '3:15-4:30', cat: 'operational', tags: ['capacity-planning', 'hands-on'], level: 2 },
  { id: 'o10', title: 'Deploying Schedule Optimization Capabilities Using Third Party Software', speaker: 'Garza & Moseby, YouTube', day: 'Tue', slot: '10:45-12:00', cat: 'operational', tags: ['scheduling', 'technology', 'optimization'], level: 2 },
  { id: 'o11', title: '60 Ideas in 60 Minutes \u2013 WFM Tips & Techniques', speaker: 'Peer Panel', day: 'Wed', slot: '1:30-2:45', cat: 'operational', tags: ['tips', 'panel', 'rapid-fire'], level: 2 },
  { id: 'o12', title: '60 Ideas in 60 Minutes \u2013 Making the Most of Your WFM Software', speaker: 'Vendor Panel', day: 'Wed', slot: '3:15-4:30', cat: 'operational', tags: ['technology', 'tips', 'vendor'], level: 2 },

  // ANALYTICS
  { id: 'a1', title: 'Beyond the Basics \u2013 What-if Scenario Modeling', speaker: 'Alpern, Cinareo & Spurlock, Fabletics', day: 'Mon', slot: '10:45-12:00', cat: 'analytics', tags: ['capacity-planning', 'scenario', 'modeling'], level: 3 },
  { id: 'a2', title: 'Using Your Capacity Planning Spreadsheets to Do Great What-Ifs', speaker: 'Ric & Chris Kosiba, Real Numbers', day: 'Mon', slot: '1:30-2:45', cat: 'analytics', tags: ['capacity-planning', 'spreadsheet', 'scenario'], level: 3 },
  { id: 'a3', title: 'Seven Tips and Tricks for Capacity Planning (And a Smidge of AI)', speaker: 'Kosiba & Kline, Real Numbers', day: 'Tue', slot: '10:45-12:00', cat: 'analytics', tags: ['capacity-planning', 'ai', 'tips'], level: 3 },
  { id: 'a4', title: 'Leveraging Advanced Analytics & BI Tools in Workforce Capacity Planning at U.S. Bank', speaker: 'Olson, Becze, Stevenson & Martinson, U.S. Bank', day: 'Tue', slot: '1:30-2:45', cat: 'analytics', tags: ['analytics', 'bi', 'capacity-planning', 'enterprise'], level: 3 },
  { id: 'a5', title: 'Capacity Planning at RCI: Inbound, Outbound, and Blended Teams', speaker: 'Scott Morgan, RCI', day: 'Tue', slot: '3:15-4:30', cat: 'analytics', tags: ['capacity-planning', 'blended', 'multi-channel'], level: 3 },
  { id: 'a6', title: 'Bridging the BPO Visibility Gap: Leveraging WFM and Analytics', speaker: 'Coert & Macolor, Google', day: 'Wed', slot: '9:15-10:30', cat: 'analytics', tags: ['bpo', 'analytics', 'outsourcing'], level: 3 },
  { id: 'a7', title: 'Sharing Key Metrics for Continuous Improvement', speaker: 'Panel: Marcella, Liriano, Seldon', day: 'Tue', slot: '3:15-4:30', cat: 'analytics', tags: ['metrics', 'improvement', 'panel'], level: 3 },
  { id: 'a8', title: 'Are We Measuring The Right Things?', speaker: 'Todd Hixson, Personify Health', day: 'Tue', slot: '10:45-12:00', cat: 'analytics', tags: ['metrics', 'kpi', 'measurement'], level: 3 },
  { id: 'a9', title: 'Determining the Best Measures of WFM Success', speaker: 'Panel: Hilliard, Dobson, Rhodes', day: 'Tue', slot: '1:30-2:45', cat: 'analytics', tags: ['metrics', 'success', 'panel'], level: 3 },

  // AI/ML
  { id: 'ai1', title: 'Generative AI Effectiveness in Workforce Management', speaker: 'Joey Campbell, Google', day: 'Mon', slot: '10:45-12:00', cat: 'aiml', tags: ['ai', 'genai', 'effectiveness'], level: 4 },
  { id: 'ai2', title: 'Bringing Machine Learning to Life in Capacity Planning at U.S. Bank', speaker: 'Olson, Becze, Stevenson & Martinson, U.S. Bank', day: 'Mon', slot: '1:30-2:45', cat: 'aiml', tags: ['ml', 'capacity-planning', 'enterprise'], level: 4 },
  { id: 'ai3', title: 'Real-Time or Bust: Turning AI Hype into WFM ROI', speaker: 'Damon Spurlock, Fabletics', day: 'Mon', slot: '3:15-4:30', cat: 'aiml', tags: ['ai', 'roi', 'real-time'], level: 4 },
  { id: 'ai4', title: 'Agent Co-Pilot AI \u2013 Lessons Learned and Actualized Returns', speaker: 'Blanton & Wood, North', day: 'Mon', slot: '3:15-4:30', cat: 'aiml', tags: ['ai', 'copilot', 'agent', 'roi'], level: 4 },
  { id: 'ai5', title: 'Precision Forecasting with Python Prophet: Hyperparameter Tuning', speaker: 'Hernandez & Macaspac, Barclays', day: 'Wed', slot: '10:45-12:00', cat: 'aiml', tags: ['ml', 'forecasting', 'python', 'technical'], level: 4 },
  { id: 'ai6', title: 'Partnering with AI: The Next Evolution of Workforce Management', speaker: 'Troy Plott, NiCE', day: 'Tue', slot: '1:30-2:45', cat: 'aiml', tags: ['ai', 'evolution', 'technology'], level: 4 },
  { id: 'ai7', title: 'The Future is WFM: The Hybrid Workforce (AI + Humans)', speaker: 'Juanita Coley, Solid Rock Consulting', day: 'Tue', slot: '3:15-4:30', cat: 'aiml', tags: ['ai', 'hybrid', 'human-ai', 'future'], level: 4 },
  { id: 'ai8', title: 'Curriculum-to-Cognition Apprenticeship Model', speaker: 'Donnelly & Hostetler, Home Depot', day: 'Tue', slot: '10:45-12:00', cat: 'aiml', tags: ['ai', 'training', 'development'], level: 4 },
  { id: 'ai9', title: "YouTube's Support Operations Transformation: Agentic AI & Automated Planning", speaker: 'Decena & Wang, YouTube', day: 'Mon', slot: '10:45-12:00', cat: 'aiml', tags: ['ai', 'agentic', 'automation', 'planning'], level: 4 },
  { id: 'ai10', title: 'Adaptive: Building Workforce Systems for an (Unpredictable) Future', speaker: 'Ted Lango, Kyodo Solutions', day: 'Tue', slot: '9:15-10:30', cat: 'aiml', tags: ['ai', 'human-ai', 'variance', 'value', 'framework'], level: 4, highlight: true },

  // STRATEGY
  { id: 's1', title: 'Selling Workforce Topics to the Executive Level', speaker: 'Panel: Hovasse, Rivera, Osterman, Pierce', day: 'Mon', slot: '10:45-12:00', cat: 'strategy', tags: ['leadership', 'executive', 'communication'], level: 3 },
  { id: 's2', title: 'Strategic Partnership: WFM + HR + Operations', speaker: 'Kirwyn Adderley, Walgreens', day: 'Mon', slot: '1:30-2:45', cat: 'strategy', tags: ['partnership', 'hr', 'cross-functional'], level: 3 },
  { id: 's3', title: 'Communicating WFM Across Your Organization', speaker: 'Panel: Persico, Krauth, Felice', day: 'Mon', slot: '3:15-4:30', cat: 'strategy', tags: ['communication', 'stakeholder', 'panel'], level: 3 },
  { id: 's4', title: 'From Chaos to Clarity: Building a Strategic Operations Team', speaker: 'Rafael Liriano, LanguageLine Solutions', day: 'Mon', slot: '1:30-2:45', cat: 'strategy', tags: ['leadership', 'team-building', 'operations'], level: 3 },
  { id: 's5', title: 'Change Management Driven Collaboration (ADKAR Model)', speaker: 'Patricia Sinclair, Humana Military', day: 'Mon', slot: '3:15-4:30', cat: 'strategy', tags: ['change-management', 'adkar', 'collaboration'], level: 3 },
  { id: 's6', title: 'The Art of the Merge: Integrating WFM into a Large Organization', speaker: 'West & Abugan, Hilton Grand Vacations', day: 'Tue', slot: '10:45-12:00', cat: 'strategy', tags: ['integration', 'merger', 'organizational'], level: 3 },
  { id: 's7', title: 'Building a Capacity Framework for Effective Stakeholder Support', speaker: 'Cessna & Janiga-Stoll, Northwestern Mutual', day: 'Mon', slot: '10:45-12:00', cat: 'strategy', tags: ['capacity-planning', 'stakeholder', 'framework'], level: 3 },
  { id: 's8', title: 'The Future Forum for Workforce Management', speaker: 'Panel: Graczyk, McFatridge', day: 'Mon', slot: '3:15-4:30', cat: 'strategy', tags: ['future', 'trends', 'panel'], level: 3 },
  { id: 's9', title: 'Breaking Down Silos', speaker: 'Panel: McGary, Parks, Tifft', day: 'Wed', slot: '10:45-12:00', cat: 'strategy', tags: ['silos', 'cross-functional', 'panel'], level: 3 },
  { id: 's10', title: 'Building & Evolving WFM', speaker: 'Lanier, CNA & Campbell, Raymond James', day: 'Wed', slot: '9:15-10:30', cat: 'strategy', tags: ['maturity', 'evolution', 'building'], level: 3 },
  { id: 's11', title: 'Ask the Workforce Wizard', speaker: 'Expert Panel', day: 'Tue', slot: '3:15-4:30', cat: 'strategy', tags: ['qa', 'expert', 'panel'], level: 3 },
  { id: 's12', title: 'How WFM can Drive Performance and Productivity', speaker: 'Watkinson & Williams, Amplix', day: 'Tue', slot: '9:15-10:30', cat: 'strategy', tags: ['performance', 'productivity', 'management'], level: 3 },

  // PEOPLE
  { id: 'p1', title: 'Fearless CX: Leading Through Change and Disengagement', speaker: 'Nate Brown, Metric Sherpa', day: 'Tue', slot: '9:15-10:30', cat: 'people', tags: ['cx', 'leadership', 'change', 'engagement'], level: 2 },
  { id: 'p2', title: 'Moments That Matter: How WFM Decisions Can Prevent Agent Burnout', speaker: 'Gaffney & McCormick, Call Design', day: 'Tue', slot: '10:45-12:00', cat: 'people', tags: ['burnout', 'agent-experience', 'wellbeing'], level: 2 },
  { id: 'p3', title: 'Beyond the Metrics: Humanizing WFM and Tailoring to Your Industry', speaker: 'Shantae Williams, Ally Financial', day: 'Tue', slot: '1:30-2:45', cat: 'people', tags: ['culture', 'industry', 'humanizing'], level: 2 },
  { id: 'p4', title: 'No Cap: Decoding the Multi-Gen Workforce for 2026 WFM', speaker: 'Marshall Lee, Human Numbers', day: 'Wed', slot: '9:15-10:30', cat: 'people', tags: ['generational', 'workforce', 'culture'], level: 2 },
  { id: 'p5', title: 'Be the Best WFM Leader for your Team', speaker: 'Panel: Harris, Hovasse, Davis', day: 'Tue', slot: '1:30-2:45', cat: 'people', tags: ['leadership', 'team', 'panel'], level: 2 },
  { id: 'p6', title: 'How to Advance Your Career in WFM', speaker: 'Panel: Rhodes, McFatridge, Morrell', day: 'Wed', slot: '10:45-12:00', cat: 'people', tags: ['career', 'development', 'panel'], level: 2 },
  { id: 'p7', title: 'On the Tightrope: Balancing Service Goals With Employee Development', speaker: 'Panel: Adderley, Persico, Graczyk', day: 'Wed', slot: '1:30-2:45', cat: 'people', tags: ['service-level', 'development', 'balance', 'panel'], level: 2 },
  { id: 'p8', title: 'Embracing Change', speaker: 'Jason Hilliard, Petsafe', day: 'Wed', slot: '3:15-4:30', cat: 'people', tags: ['change', 'mindset'], level: 2 },
  { id: 'p9', title: "Hey \u2014 We're Part of the Team, Too!", speaker: 'Todd Hixson, Personify Health', day: 'Wed', slot: '1:30-2:45', cat: 'people', tags: ['culture', 'belonging', 'wfm-team'], level: 2 },
  { id: 'p10', title: 'Seasons of Change: Lessons Learned from Changes in Systems', speaker: 'Panel: Davis, Marcella, Taylor', day: 'Wed', slot: '3:15-4:30', cat: 'people', tags: ['systems', 'change', 'migration', 'panel'], level: 2 },
];

const catMeta = {
  foundations: { label: 'Fundamentos', color: '#52B788', icon: '\u25FC' },
  operational: { label: 'Operacional', color: '#4A90D9', icon: '\u25C6' },
  analytics:   { label: 'Anal\u00edtica',   color: '#B07FCC', icon: '\u25B2' },
  aiml:        { label: 'IA / ML',     color: '#E05C5C', icon: '\u25CF' },
  strategy:    { label: 'Estrategia',    color: '#C9A227', icon: '\u2605' },
  people:      { label: 'Personas',      color: '#5BA3C9', icon: '\u2666' },
};

const levelLabels = { 1: 'Traditional', 2: 'Applied', 3: 'Advanced', 4: 'Emerging' };
const dayOrder = ['Mon', 'Tue', 'Wed'];
const dayLabels = { Mon: 'Lunes, 27 de abril', Tue: 'Martes, 28 de abril', Wed: 'Mi\u00e9rcoles, 29 de abril' };
const dayFilterLabels = { All: 'Todos', Mon: 'Lun', Tue: 'Mar', Wed: 'Mi\u00e9' };
const slotOrder = ['9:15-10:30', '9:15-12:00', '10:45-12:00', '1:30-2:45', '3:15-4:30'];

// ── Questions ─────────────────────────────────────────────────────────────────

const questions = [
  {
    id: 'role',
    text: '\u00bfCu\u00e1l es tu rol principal?',
    options: [
      { label: 'Analista / Programador de WFM', value: 'analyst' },
      { label: 'Gerente / Director de WFM', value: 'manager' },
      { label: 'VP / L\u00edder Senior', value: 'leader' },
      { label: 'L\u00edder de Operaciones / CX', value: 'ops' },
      { label: 'Nuevo en WFM', value: 'new' },
    ],
  },
  {
    id: 'experience',
    text: '\u00bfCu\u00e1ntos a\u00f1os en WFM u operaciones de contact center?',
    options: [
      { label: '0\u20132 a\u00f1os', value: 'junior' },
      { label: '3\u20137 a\u00f1os', value: 'mid' },
      { label: '8\u201315 a\u00f1os', value: 'senior' },
      { label: '15+ a\u00f1os', value: 'veteran' },
    ],
  },
  {
    id: 'interests',
    text: '\u00bfQu\u00e9 temas te interesan m\u00e1s? (elige hasta 3)',
    multi: true,
    max: 3,
    options: [
      { label: 'Pron\u00f3stico y Dotaci\u00f3n', value: 'forecasting' },
      { label: 'Programaci\u00f3n y Adherencia', value: 'scheduling' },
      { label: 'Planificaci\u00f3n de Capacidad', value: 'capacity-planning' },
      { label: 'IA y Aprendizaje Autom\u00e1tico', value: 'ai' },
      { label: 'WFM de Back Office', value: 'back-office' },
      { label: 'M\u00e9tricas y Anal\u00edtica', value: 'metrics' },
      { label: 'Liderazgo y Estrategia', value: 'leadership' },
      { label: 'Personas y Cultura', value: 'culture' },
      { label: 'Desarrollo Profesional', value: 'career' },
    ],
  },
  {
    id: 'goal',
    text: '\u00bfQu\u00e9 es lo que m\u00e1s quieres de esta conferencia?',
    options: [
      { label: 'Aprender fundamentos y desarrollar habilidades', value: 'learn' },
      { label: 'Avanzar en mi pr\u00e1ctica actual', value: 'advance' },
      { label: 'Explorar tendencias emergentes e IA', value: 'explore' },
      { label: 'Hacer networking y escuchar diversas perspectivas', value: 'network' },
      { label: 'Llevar un plan estrat\u00e9gico para mi equipo', value: 'strategic' },
    ],
  },
];

// ── Scoring engine ────────────────────────────────────────────────────────────

function scoreSession(s, answers) {
  let score = 0;
  const { role, experience, interests, goal } = answers;

  // Role-based category affinity
  const roleCatBoost = {
    analyst:  { foundations: 3, operational: 3, analytics: 1 },
    manager:  { operational: 2, analytics: 2, strategy: 2, people: 1 },
    leader:   { strategy: 3, aiml: 2, analytics: 1, people: 1 },
    ops:      { strategy: 2, people: 2, analytics: 1, aiml: 1 },
    new:      { foundations: 4, people: 1 },
  };
  score += (roleCatBoost[role]?.[s.cat] || 0);

  // Experience-level alignment
  const expLevelFit = {
    junior: { 1: 4, 2: 2, 3: 0, 4: -1 },
    mid:    { 1: 1, 2: 3, 3: 2, 4: 1 },
    senior: { 1: -1, 2: 1, 3: 3, 4: 2 },
    veteran:{ 1: -2, 2: 0, 3: 2, 4: 3 },
  };
  score += (expLevelFit[experience]?.[s.level] || 0);

  // Interest tag matching
  const interestTagMap = {
    'forecasting': ['forecasting', 'fundamentals', 'erlang', 'staffing', 'modeling'],
    'scheduling': ['scheduling', 'adherence', 'flexibility', 'real-time', 'intraday', 'optimization'],
    'capacity-planning': ['capacity-planning', 'scenario', 'spreadsheet', 'modeling'],
    'ai': ['ai', 'ml', 'genai', 'agentic', 'automation', 'human-ai', 'copilot', 'python'],
    'back-office': ['back-office', 'expansion'],
    'metrics': ['metrics', 'kpi', 'measurement', 'analytics', 'bi', 'performance', 'improvement'],
    'leadership': ['leadership', 'executive', 'communication', 'stakeholder', 'strategy', 'team-building', 'change-management'],
    'culture': ['culture', 'engagement', 'burnout', 'wellbeing', 'humanizing', 'belonging', 'generational'],
    'career': ['career', 'development', 'certification'],
  };
  if (interests) {
    interests.forEach(interest => {
      const matchTags = interestTagMap[interest] || [];
      const matches = s.tags.filter(t => matchTags.includes(t)).length;
      score += matches * 2;
    });
  }

  // Goal boost
  const goalBoost = {
    learn:     { foundations: 3, operational: 1 },
    advance:   { operational: 2, analytics: 2 },
    explore:   { aiml: 3, analytics: 1 },
    network:   { strategy: 1, people: 1 },
    strategic: { strategy: 3, aiml: 1, analytics: 1 },
  };
  score += (goalBoost[goal]?.[s.cat] || 0);

  // Panels get a small boost for 'network' goal
  if (goal === 'network' && s.tags.includes('panel')) score += 2;

  // Hands-on / interactive get a boost for 'learn' goal
  if (goal === 'learn' && s.tags.includes('hands-on')) score += 2;

  // Always boost Ted's session slightly
  if (s.highlight) score += 2;

  return score;
}

function buildRecommendation(answers) {
  const scored = sessions.map(s => ({ ...s, score: scoreSession(s, answers) }))
    .sort((a, b) => b.score - a.score);

  // Pick top sessions avoiding time conflicts
  const picked = [];
  const slotsTaken = new Set();

  for (const s of scored) {
    const slotKey = `${s.day}-${s.slot}`;
    if (slotsTaken.has(slotKey)) continue;
    picked.push(s);
    slotsTaken.add(slotKey);
    if (picked.length >= 12) break;
  }

  return picked;
}

// ── Components ────────────────────────────────────────────────────────────────

function AgentMessage({ children, typing }) {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
        background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 12, color: '#C9A227', marginTop: 2,
      }}>
        W
      </div>
      <div style={{
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '2px 12px 12px 12px', padding: '12px 16px',
        fontSize: 14, color: '#CCC', lineHeight: 1.6, maxWidth: 520,
      }}>
        {typing ? (
          <span className="mono" style={{ color: '#666', fontSize: 12 }}>
            analizando tus preferencias...
          </span>
        ) : children}
      </div>
    </div>
  );
}

function UserMessage({ children }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 20 }}>
      <div style={{
        background: 'rgba(201,162,39,0.1)', border: '1px solid rgba(201,162,39,0.2)',
        borderRadius: '12px 2px 12px 12px', padding: '10px 16px',
        fontSize: 13, color: '#C9A227', maxWidth: 400,
      }}>
        {children}
      </div>
    </div>
  );
}

function ScheduleView({ picked, onRemove, onAddMore }) {
  const grouped = {};
  dayOrder.forEach(d => { grouped[d] = []; });
  picked.forEach(s => { if (grouped[s.day]) grouped[s.day].push(s); });
  Object.values(grouped).forEach(arr => arr.sort((a, b) =>
    slotOrder.indexOf(a.slot) - slotOrder.indexOf(b.slot)
  ));

  return (
    <div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 24, flexWrap: 'wrap', gap: 12,
      }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 'normal', color: '#F0EBE0', marginBottom: 4 }}>
            Tu Agenda Personalizada
          </h2>
          <div className="mono" style={{ fontSize: 11, color: '#666' }}>
            {picked.length} sesiones seleccionadas &middot; haz clic en &times; para eliminar
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={onAddMore} className="ghost-btn" style={{ fontSize: 10, padding: '6px 14px' }}>
            + Agregar M&aacute;s
          </button>
          <button
            onClick={() => window.print()}
            className="ghost-btn ghost-btn--secondary"
            style={{ fontSize: 10, padding: '6px 14px' }}
          >
            Imprimir
          </button>
        </div>
      </div>

      {dayOrder.map(day => {
        const daySessions = grouped[day];
        if (daySessions.length === 0) return null;
        return (
          <div key={day} style={{ marginBottom: 32 }}>
            <div className="mono" style={{
              fontSize: 11, letterSpacing: '0.15em', color: '#C9A227',
              textTransform: 'uppercase', marginBottom: 12,
              paddingBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              {dayLabels[day]}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {daySessions.map(s => {
                const meta = catMeta[s.cat];
                return (
                  <div key={s.id} style={{
                    display: 'flex', gap: 12, alignItems: 'flex-start',
                    padding: '12px 14px', borderRadius: 4,
                    background: s.highlight ? 'rgba(201,162,39,0.08)' : 'rgba(255,255,255,0.02)',
                    border: `1px solid ${s.highlight ? 'rgba(201,162,39,0.2)' : 'rgba(255,255,255,0.06)'}`,
                  }}>
                    <div className="mono" style={{
                      fontSize: 11, color: '#888', flexShrink: 0, width: 90, marginTop: 2,
                    }}>
                      {s.slot}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: 13, color: s.highlight ? '#C9A227' : '#F0EBE0',
                        fontWeight: s.highlight ? 'bold' : 'normal', lineHeight: 1.4, marginBottom: 4,
                      }}>
                        {s.title}
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span className="mono" style={{ fontSize: 10, color: '#666' }}>{s.speaker}</span>
                        <span style={{
                          fontSize: 9, padding: '1px 6px', borderRadius: 2,
                          background: meta.color + '22', border: `1px solid ${meta.color}33`,
                          color: meta.color, fontFamily: "'JetBrains Mono', monospace",
                        }}>
                          {meta.icon} {meta.label}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemove(s.id)}
                      style={{
                        background: 'none', border: 'none', color: '#555', cursor: 'pointer',
                        fontSize: 14, padding: '2px 6px', flexShrink: 0,
                      }}
                      title="Eliminar de la agenda"
                    >
                      &times;
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function BrowseAdd({ picked, onAdd, onDone }) {
  const [dayFilter, setDayFilter] = useState('All');
  const [catFilter, setCatFilter] = useState('all');
  const pickedIds = new Set(picked.map(s => s.id));
  const pickedSlots = new Set(picked.map(s => `${s.day}-${s.slot}`));

  const filtered = sessions.filter(s => {
    if (dayFilter !== 'All' && s.day !== dayFilter) return false;
    if (catFilter !== 'all' && s.cat !== catFilter) return false;
    return true;
  });

  return (
    <div>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 20, flexWrap: 'wrap', gap: 12,
      }}>
        <h3 style={{ fontSize: 16, fontWeight: 'normal', color: '#F0EBE0' }}>Explorar Sesiones</h3>
        <button onClick={onDone} className="ghost-btn" style={{ fontSize: 10, padding: '6px 14px' }}>
          Listo
        </button>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
        {['All', 'Mon', 'Tue', 'Wed'].map(d => (
          <button key={d} onClick={() => setDayFilter(d)} className="mono" style={{
            padding: '3px 10px', fontSize: 10, borderRadius: 2, cursor: 'pointer',
            background: dayFilter === d ? 'rgba(201,162,39,0.13)' : 'transparent',
            border: `1px solid ${dayFilter === d ? '#C9A227' : 'rgba(255,255,255,0.12)'}`,
            color: dayFilter === d ? '#C9A227' : '#888',
          }}>{dayFilterLabels[d]}</button>
        ))}
        <span style={{ width: 1, background: 'rgba(255,255,255,0.1)', margin: '0 4px' }} />
        <button onClick={() => setCatFilter('all')} className="mono" style={{
          padding: '3px 10px', fontSize: 10, borderRadius: 2, cursor: 'pointer',
          background: catFilter === 'all' ? 'rgba(255,255,255,0.08)' : 'transparent',
          border: `1px solid ${catFilter === 'all' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'}`,
          color: catFilter === 'all' ? '#CCC' : '#666',
        }}>Todos</button>
        {Object.entries(catMeta).map(([key, m]) => (
          <button key={key} onClick={() => setCatFilter(key)} className="mono" style={{
            padding: '3px 10px', fontSize: 10, borderRadius: 2, cursor: 'pointer',
            background: catFilter === key ? m.color + '22' : 'transparent',
            border: `1px solid ${catFilter === key ? m.color + '44' : 'rgba(255,255,255,0.08)'}`,
            color: catFilter === key ? m.color : '#666',
          }}>{m.label}</button>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 400, overflow: 'auto' }}>
        {filtered.map(s => {
          const isPicked = pickedIds.has(s.id);
          const slotKey = `${s.day}-${s.slot}`;
          const hasConflict = !isPicked && pickedSlots.has(slotKey);
          const meta = catMeta[s.cat];
          return (
            <div key={s.id} style={{
              display: 'flex', gap: 10, alignItems: 'center', padding: '8px 10px',
              borderRadius: 3, background: isPicked ? 'rgba(201,162,39,0.06)' : 'rgba(255,255,255,0.02)',
              border: `1px solid ${isPicked ? 'rgba(201,162,39,0.2)' : 'rgba(255,255,255,0.05)'}`,
              opacity: hasConflict ? 0.4 : 1,
            }}>
              <button
                onClick={() => !isPicked && !hasConflict && onAdd(s)}
                disabled={isPicked || hasConflict}
                style={{
                  width: 22, height: 22, borderRadius: 3, flexShrink: 0, cursor: isPicked || hasConflict ? 'default' : 'pointer',
                  background: isPicked ? '#C9A227' : 'transparent',
                  border: `1px solid ${isPicked ? '#C9A227' : 'rgba(255,255,255,0.15)'}`,
                  color: isPicked ? '#0F1117' : '#666', fontSize: 12, display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                {isPicked ? '\u2713' : '+'}
              </button>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11.5, color: '#CCC', lineHeight: 1.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {s.title}
                </div>
                <div className="mono" style={{ fontSize: 9, color: '#666', marginTop: 2 }}>
                  {dayFilterLabels[s.day]} {s.slot} &middot; <span style={{ color: meta.color }}>{meta.label}</span>
                  {hasConflict && <span style={{ color: '#E05C5C' }}> &middot; conflicto con sesi&oacute;n seleccionada</span>}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Planner() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [multiSelect, setMultiSelect] = useState([]);
  const [conversation, setConversation] = useState([]);
  const [picked, setPicked] = useState([]);
  const [phase, setPhase] = useState('chat'); // chat | schedule | browse
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation, typing]);

  const addToConvo = (item) => setConversation(prev => [...prev, item]);

  const handleAnswer = (q, value) => {
    if (q.multi) {
      setMultiSelect(prev => {
        if (prev.includes(value)) return prev.filter(v => v !== value);
        if (prev.length >= q.max) return prev;
        return [...prev, value];
      });
      return;
    }

    const label = q.options.find(o => o.value === value)?.label || value;
    addToConvo({ type: 'user', text: label });

    const newAnswers = { ...answers, [q.id]: value };
    setAnswers(newAnswers);

    if (step + 1 < questions.length) {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setStep(step + 1);
        addToConvo({ type: 'agent', text: questions[step + 1].text });
      }, 600);
    } else {
      generateSchedule(newAnswers);
    }
  };

  const handleMultiSubmit = (q) => {
    const labels = multiSelect.map(v => q.options.find(o => o.value === v)?.label).join(', ');
    addToConvo({ type: 'user', text: labels });

    const newAnswers = { ...answers, [q.id]: multiSelect };
    setAnswers(newAnswers);
    setMultiSelect([]);

    if (step + 1 < questions.length) {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setStep(step + 1);
        addToConvo({ type: 'agent', text: questions[step + 1].text });
      }, 600);
    } else {
      generateSchedule(newAnswers);
    }
  };

  const generateSchedule = (finalAnswers) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const recommended = buildRecommendation(finalAnswers);
      setPicked(recommended);
      addToConvo({
        type: 'agent',
        text: `He creado una agenda personalizada de ${recommended.length} sesiones basada en tu perfil. Puedes eliminar sesiones, agregar nuevas o imprimir tu horario.`,
      });
      setPhase('schedule');
    }, 1200);
  };

  const startOver = () => {
    setStep(0);
    setAnswers({});
    setMultiSelect([]);
    setConversation([]);
    setPicked([]);
    setPhase('chat');
    setTyping(false);
  };

  // Initialize first question
  useEffect(() => {
    if (conversation.length === 0) {
      setConversation([
        { type: 'agent', text: 'Soy el Agente de Agenda de WFM Labs. Te ayudar\u00e9 a crear un horario personalizado para SWPP 2026 en unos 30 segundos. Comencemos.' },
        { type: 'agent', text: questions[0].text },
      ]);
    }
  }, []);

  const currentQ = questions[step];

  return (
    <div>
      {/* Header */}
      <section style={{
        borderBottom: '1px solid var(--border)', padding: '48px 0 36px',
        background: 'linear-gradient(180deg, #13151F 0%, #0F1117 100%)',
      }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(201,162,39,0.15)', border: '1px solid rgba(201,162,39,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, color: '#C9A227',
            }}>
              W
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 'normal', color: '#F0EBE0', margin: 0 }}>
                Creador de Agenda
              </h1>
              <div className="mono" style={{ fontSize: 10, color: '#666', letterSpacing: '0.1em' }}>
                Impulsado por IA Ag&eacute;ntica de WFM Labs
              </div>
            </div>
          </div>
          <p style={{ fontSize: 14, color: '#999', lineHeight: 1.5 }}>
            Responde cuatro preguntas r&aacute;pidas y crear&eacute; un horario personalizado sin conflictos adaptado a tu rol e intereses.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section style={{ padding: '32px 0 80px' }}>
        <div className="container" style={{ maxWidth: 700 }}>

          {phase !== 'browse' && (
            <div ref={scrollRef} style={{ marginBottom: 24 }}>
              {/* Conversation history */}
              {conversation.map((msg, i) => (
                msg.type === 'agent'
                  ? <AgentMessage key={i}>{msg.text}</AgentMessage>
                  : <UserMessage key={i}>{msg.text}</UserMessage>
              ))}
              {typing && <AgentMessage typing />}
            </div>
          )}

          {/* Question options (only during chat phase) */}
          {phase === 'chat' && !typing && currentQ && (
            <div style={{ marginLeft: 40, marginBottom: 24 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {currentQ.options.map(opt => {
                  const isSelected = currentQ.multi && multiSelect.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      onClick={() => handleAnswer(currentQ, opt.value)}
                      style={{
                        padding: '10px 16px', borderRadius: 4, cursor: 'pointer', textAlign: 'left',
                        background: isSelected ? 'rgba(201,162,39,0.1)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${isSelected ? 'rgba(201,162,39,0.3)' : 'rgba(255,255,255,0.08)'}`,
                        color: isSelected ? '#C9A227' : '#CCC', fontSize: 13,
                        transition: 'all 0.15s',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {currentQ.multi && multiSelect.length > 0 && (
                <button
                  onClick={() => handleMultiSubmit(currentQ)}
                  className="ghost-btn"
                  style={{ marginTop: 12, fontSize: 11, padding: '8px 20px' }}
                >
                  Continuar con {multiSelect.length} seleccionados &rarr;
                </button>
              )}
            </div>
          )}

          {/* Schedule view */}
          {phase === 'schedule' && (
            <div>
              <ScheduleView
                picked={picked}
                onRemove={(id) => setPicked(prev => prev.filter(s => s.id !== id))}
                onAddMore={() => setPhase('browse')}
              />
              <div style={{ marginTop: 32, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <button onClick={startOver} className="ghost-btn ghost-btn--secondary" style={{ fontSize: 10, padding: '6px 14px' }}>
                  Empezar de Nuevo
                </button>
              </div>
            </div>
          )}

          {/* Browse + add sessions */}
          {phase === 'browse' && (
            <BrowseAdd
              picked={picked}
              onAdd={(s) => setPicked(prev => [...prev, s])}
              onDone={() => setPhase('schedule')}
            />
          )}

        </div>
      </section>

      <style>{`
        @media print {
          nav, footer, .ghost-btn, button { display: none !important; }
          section:first-of-type { display: none !important; }
          div[style*="conversation"] { display: none !important; }
        }
      `}</style>
    </div>
  );
}
