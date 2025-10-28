import type { Topic, Progress } from './types';

export const topics: Topic[] = [
  {
    slug: 'kinematics',
    title: 'Kinematics',
    description: 'Describing motion using equations and graphs.',
    explanation: `
      <p>Kinematics is the branch of classical mechanics that describes the motion of points, bodies (objects), and systems of bodies (groups of objects) without considering the forces that cause them to move.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Displacement, Velocity, and Acceleration:</strong> Understanding the vector nature of these quantities.</li>
        <li><strong>Equations of Motion (SUVAT):</strong> Using v = u + at, s = ut + 0.5at², v² = u² + 2as for constant acceleration.</li>
        <li><strong>Graphs of Motion:</strong> Interpreting displacement-time, velocity-time, and acceleration-time graphs. The gradient and area under these graphs provide crucial information.</li>
      </ul>
    `,
  },
  {
    slug: 'dynamics',
    title: 'Dynamics',
    description: 'Understanding the causes of motion: forces.',
    explanation: `
      <p>Dynamics is the study of the forces that cause objects and systems to move. It is fundamentally based on Newton's Laws of Motion.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Newton's First Law:</strong> An object stays at rest or in uniform motion unless acted upon by a net external force. This introduces the concept of inertia.</li>
        <li><strong>Newton's Second Law:</strong> The net force on an object is equal to the rate of change of its momentum (F = ma for constant mass).</li>
        <li><strong>Newton's Third Law:</strong> For every action, there is an equal and opposite reaction.</li>
        <li><strong>Momentum:</strong> The product of mass and velocity (p = mv). The principle of conservation of momentum is a key tool.</li>
      </ul>
    `,
  },
  {
    slug: 'forces-density-pressure',
    title: 'Forces, Density & Pressure',
    description: 'Exploring forces in equilibrium, density of materials, and pressure in fluids.',
    explanation: `
      <p>This topic covers the equilibrium of forces and introduces concepts of density and pressure, which are crucial for understanding the behavior of materials and fluids.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Equilibrium:</strong> An object is in equilibrium when the net force and net torque acting on it are zero.</li>
        <li><strong>Density:</strong> Mass per unit volume (ρ = m/V).</li>
        <li><strong>Pressure:</strong> Force per unit area (p = F/A). In fluids, pressure is calculated using p = hρg.</li>
        <li><strong>Archimedes' Principle:</strong> The upthrust on an object submerged in a fluid is equal to the weight of the fluid displaced.</li>
      </ul>
    `,
  },
  {
    slug: 'work-energy-power',
    title: 'Work, Energy & Power',
    description: 'The concepts of work, different forms of energy, and the rate of energy transfer.',
    explanation: `
      <p>This is a fundamental area of physics, introducing the concepts of energy and its transfer. The principle of conservation of energy is a cornerstone of all science.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Work Done:</strong> The product of a force and the distance moved in the direction of the force (W = Fd cosθ).</li>
        <li><strong>Energy:</strong> The capacity to do work. Key forms include Kinetic Energy (Ek = 0.5mv²) and Gravitational Potential Energy (Ep = mgh).</li>
        <li><strong>Conservation of Energy:</strong> Energy cannot be created or destroyed, only transferred from one form to another.</li>
        <li><strong>Power:</strong> The rate at which work is done or energy is transferred (P = W/t = Fv).</li>
      </ul>
    `,
  },
  {
    slug: 'waves',
    title: 'Waves',
    description: 'Properties of mechanical and electromagnetic waves.',
    explanation: `
      <p>Waves are carriers of energy without the transfer of matter. This topic explores their fundamental properties and behaviors.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Transverse & Longitudinal Waves:</strong> Understanding the direction of oscillation relative to energy transfer.</li>
        <li><strong>Wave Properties:</strong> Defining and using amplitude, frequency (f), wavelength (λ), period (T), and wave speed (v = fλ).</li>
        <li><strong>The Electromagnetic Spectrum:</strong> A family of transverse waves that travel at the speed of light in a vacuum.</li>
        <li><strong>Polarisation:</strong> A phenomenon exclusive to transverse waves where oscillations are restricted to a single plane.</li>
      </ul>
    `,
  },
  {
    slug: 'superposition',
    title: 'Superposition',
    description: 'Interference, diffraction, and stationary waves.',
    explanation: `
      <p>The principle of superposition states that when two or more waves meet at a point, the resultant displacement is the vector sum of the individual displacements. This leads to phenomena like interference and diffraction.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Interference:</strong> Constructive and destructive interference from two coherent sources. Path difference and phase difference are key.</li>
        <li><strong>Diffraction:</strong> The spreading of waves as they pass through an aperture or around an obstacle.</li>
        <li><strong>Stationary Waves:</strong> Formed by the superposition of two progressive waves of the same frequency and amplitude, travelling in opposite directions. Characterized by nodes and antinodes.</li>
      </ul>
    `,
  },
    {
    slug: 'electric-fields',
    title: 'Electric Fields',
    description: 'Forces between charges and the concept of electric fields.',
     explanation: `
      <p>An electric field is a region of space where a charged particle experiences a force. This topic covers the laws governing these forces and the representation of fields.</p>
      <h4 class="font-semibold mt-4 mb-2">Key Concepts:</h4>
      <ul class="list-disc list-inside space-y-1">
        <li><strong>Coulomb's Law:</strong> The force between two point charges is proportional to the product of the charges and inversely proportional to the square of their separation.</li>
        <li><strong>Electric Field Strength (E):</strong> Force per unit positive charge (E = F/q). For a point charge, E = kQ/r².</li>
        <li><strong>Electric Potential (V):</strong> Work done per unit positive charge in bringing a charge from infinity to a point in the field.</li>
        <li><strong>Field Lines and Equipotentials:</strong> Visualizing electric fields. Field lines show the direction of the force on a positive charge, and equipotentials are lines of constant potential.</li>
      </ul>
    `,
  },
];

export const progressData: Progress[] = [
  { topic: 'Kinematics', score: 85 },
  { topic: 'Dynamics', score: 92 },
  { topic: 'Forces', score: 65 },
  { topic: 'Energy', score: 78 },
  { topic: 'Waves', score: 55 },
  { topic: 'Superposition', score: 72 },
  { topic: 'Electric Fields', score: 40 },
];
