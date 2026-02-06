import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';

// Types
interface KnowledgeCheck {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Concept {
  id: string;
  title: string;
  wisdom: string;
  explanation: string;
  alternateExplanation: string;
  helpfulTips: string[];
  visualType?: string;
  knowledgeChecks: KnowledgeCheck[];
}

interface Module {
  title: string;
  concepts: Concept[];
}

interface User {
  id: string;
  email: string;
  name?: string;
}

interface StudentStats {
  conceptsCompleted: number;
  totalConcepts: number;
  avgScore: number;
  avgConfidence: number;
  totalTimeMinutes: number;
}

interface ProgressRecord {
  concept_id: string;
  completed: boolean;
  score: number;
  confidence: number;
}

// Curriculum - 12 concepts in 4 modules
const modules: Module[] = [
  {
    title: "Module 1: You Are Stardust",
    concepts: [
      {
        id: 'stardust-origin',
        title: 'The Most Amazing Thing About You',
        wisdom: "You are not IN the universe - you ARE the universe, experiencing itself.",
        explanation: `Let me tell you something incredible about yourself...

Right now, you contain about 7 octillion atoms. And here's the mind-blowing part:

Every single one was forged inside a star.

Not our Sun - it's too young. YOUR atoms came from ancient giant stars that exploded billions of years before our solar system existed.

When these massive stars ran out of fuel, they exploded as supernovae - scattering their atoms across space like cosmic seeds.

Some of those atoms became Earth. And some became YOU.

The carbon in your muscles, the oxygen you breathe, the iron in your blood - all cooked up inside stars.

You're not just looking at the stars. You're made OF them.

As Carl Sagan said: "We are a way for the cosmos to know itself."

When we study chemistry, we're studying how stardust became YOU.`,
        alternateExplanation: `Think of it simply: Stars are atom factories.

Big stars get super hot inside. So hot that small atoms smash together and make bigger atoms.

When stars explode, they scatter these atoms everywhere - like cosmic confetti.

Those atoms eventually became planets, oceans, plants, animals... and you!

Every atom in your body was made inside a star billions of years ago.`,
        helpfulTips: [
          "Stars create atoms through nuclear fusion (smashing atoms together)",
          "Supernovae (exploding stars) scatter these atoms across space",
          "Your body contains atoms from many different ancient stars"
        ],
        visualType: 'stardust-journey',
        knowledgeChecks: [
          { id: 'so1', question: "Where were your atoms originally created?", options: ["On Earth", "In our Sun", "Inside ancient exploding stars", "In the Big Bang"], correct: 2, explanation: "Ancient stars! When they exploded as supernovae, they scattered atoms across space - eventually becoming you!" },
          { id: 'so2', question: "What event spread heavy elements like carbon across the universe?", options: ["Black holes", "Supernovae", "Meteor showers", "Solar flares"], correct: 1, explanation: "Supernovae! When giant stars die, they explode with incredible force, scattering all the elements they created." }
        ]
      },
      {
        id: 'carbon-creation',
        title: 'How Stars Make Carbon',
        wisdom: "Inside every star is a factory, fusing simple atoms into everything you're made of.",
        explanation: `How do stars make carbon? Let me take you inside a stellar core...

Deep inside a massive star, it's about 100 MILLION degrees. At these temperatures, atoms smash together and stick - this is nuclear fusion.

The recipe for carbon:

Step 1: Fuse hydrogen into helium
Step 2: The "Triple-Alpha Process" - THREE helium atoms smash together almost simultaneously

3 helium → 1 carbon + energy

This is incredibly rare! But stars are so massive it happens constantly.

Why does this matter for YOU?

Carbon has exactly 6 protons, which gives it unique properties. It can form 4 bonds with other atoms, creating incredibly complex molecules.

Without carbon from stars: No DNA, no proteins, no sugars, no YOU.

Every carbon atom in your body went through this exact process inside a star!`,
        alternateExplanation: `Stars make carbon by smashing smaller atoms together.

It works like this:
1. Hydrogen atoms fuse to make helium (2 protons)
2. Three helium atoms fuse to make carbon (6 protons)

This only happens at 100 million degrees - only inside stars!

Carbon is special because it has 6 protons, which lets it form 4 bonds. This makes it perfect for building complex molecules like DNA.`,
        helpfulTips: [
          "Carbon is made when 3 helium atoms fuse together",
          "This only happens at ~100 million degrees (inside stars)",
          "Carbon has 6 protons - this is what makes it carbon"
        ],
        visualType: 'star-fusion',
        knowledgeChecks: [
          { id: 'cc1', question: "What process creates carbon inside stars?", options: ["Chemical reactions", "Nuclear fusion (triple-alpha)", "Radioactive decay", "Lightning"], correct: 1, explanation: "Nuclear fusion! Three helium nuclei fuse together. This only happens at about 100 million degrees." },
          { id: 'cc2', question: "How many protons does carbon have?", options: ["4", "6", "8", "12"], correct: 1, explanation: "Carbon has exactly 6 protons! This number IS carbon's identity - it's what makes carbon carbon." }
        ]
      },
      {
        id: 'carbon-structure',
        title: 'Meet the Carbon Atom',
        wisdom: "Six protons, six electrons - a simple recipe that makes all of life possible.",
        explanation: `Let's zoom in and meet a carbon atom. Remember, this little guy was born inside a star!

THE NUCLEUS (center):
• 6 protons (positive charge)
• 6 neutrons (no charge)

The protons give carbon its identity. EVERY carbon atom has exactly 6 protons.

THE ELECTRONS (around it):
• 6 electrons (negative charge)

These electrons are where the magic happens! They're what allow carbon to connect with other atoms.

Here's something wild: the nucleus contains 99.9% of the atom's mass, but it's incredibly tiny. If the nucleus were a marble at center field, the electrons would be at the edge of the stadium!

Most of an atom is empty space. YOU are mostly empty space!

But those 6 electrons are what chemistry is all about - they're carbon's "hands" for connecting with other atoms.`,
        alternateExplanation: `A carbon atom is like a tiny solar system:

Center (nucleus): 6 protons + 6 neutrons
Around it: 6 electrons buzzing around

The protons are positive (+)
The electrons are negative (-)
They balance out, so the atom is neutral.

The 6 protons are what make it carbon. Change that number and it's a different element!`,
        helpfulTips: [
          "6 protons = carbon (this defines the element)",
          "Protons and neutrons are in the nucleus (center)",
          "Electrons orbit outside and do the bonding"
        ],
        visualType: 'carbon-atom-labeled',
        knowledgeChecks: [
          { id: 'cs1', question: "What's in the nucleus of a carbon atom?", options: ["Just protons", "Just electrons", "Protons and neutrons", "Protons and electrons"], correct: 2, explanation: "Protons and neutrons! The nucleus is the dense center. Electrons orbit outside." },
          { id: 'cs2', question: "Where is most of an atom's mass?", options: ["In the electrons", "In the nucleus", "Spread evenly", "In empty space"], correct: 1, explanation: "The nucleus has 99.9% of the mass, even though it's tiny! Atoms are mostly empty space." }
        ]
      }
    ]
  },
  {
    title: "Module 2: Where Electrons Live",
    concepts: [
      {
        id: 'electron-clouds',
        title: 'Electrons Are Weird (In the Best Way)',
        wisdom: "Forget planets orbiting. Reality is stranger and more beautiful.",
        explanation: `Here's where things get wonderfully weird...

You might imagine electrons orbiting like planets. Scientists thought so too at first. But nature had a surprise!

Electrons don't follow neat paths. Instead, they exist as "probability clouds" - fuzzy regions where an electron is LIKELY to be found.

Think of a hummingbird near a flower. It moves so fast you just see a blur. You can only say "it's probably somewhere in this region."

Electrons are like that, but weirder - they genuinely don't have a precise location until measured!

These probability clouds are called ORBITALS.

An orbital isn't a path. It's a 3D map showing where an electron is likely to be. Denser cloud = higher probability.

Why does this matter?

The SHAPE of electron clouds determines how atoms connect! When atoms bond, their clouds overlap and merge.`,
        alternateExplanation: `Electrons don't orbit like planets - they form fuzzy clouds.

Imagine spraying a hose around a ball. The water droplets are more dense near the ball, less dense far away. That's like an electron cloud!

We call these clouds "orbitals." They show where the electron probably is - not a path it follows.

Different orbitals have different shapes, and these shapes matter for how atoms bond together.`,
        helpfulTips: [
          "Orbitals are probability clouds, not paths",
          "Denser cloud = more likely to find the electron there",
          "Orbital shapes determine how atoms bond"
        ],
        visualType: 'probability-cloud',
        knowledgeChecks: [
          { id: 'ec1', question: "What is an orbital?", options: ["A circular path", "A probability region where electrons likely are", "The center of an atom", "A type of bond"], correct: 1, explanation: "A probability cloud! It shows where an electron is likely to be found, not a path it follows." },
          { id: 'ec2', question: "Why do orbital shapes matter?", options: ["They determine mass", "They determine how atoms bond", "They contain protons", "They create gravity"], correct: 1, explanation: "Orbital shapes determine bonding! When atoms connect, their electron clouds overlap." }
        ]
      },
      {
        id: 'schrodinger-shapes',
        title: 'The Shapes of Electron Clouds',
        wisdom: "Schrödinger's equation reveals the beautiful geometry of atoms.",
        explanation: `In 1926, physicist Schrödinger figured out the shapes of electron clouds.

His equation (Ĥψ = Eψ) predicts different orbital shapes:

s-orbitals: SPHERICAL (like a fuzzy ball)
• The simplest shape
• Electrons can be anywhere at a given distance

p-orbitals: TWO LOBES (like a figure-8 or dumbbell)
• Imagine two balloons tied at the nucleus
• Come in 3 orientations: x, y, and z directions

When scientists tested these predictions - Schrödinger was RIGHT!

Each orbital can hold at most 2 electrons (spinning opposite directions).

An s orbital: holds 2 electrons max
Three p orbitals: hold 6 electrons total (2 each)

This is why chemistry works - we can predict where electrons are!`,
        alternateExplanation: `Electron clouds come in specific shapes:

s-orbital = a sphere (ball shape)
• Simplest type
• Can hold 2 electrons

p-orbital = a dumbbell/figure-8 shape
• Has two lobes on opposite sides
• Comes in 3 orientations (x, y, z)
• Each can hold 2 electrons (6 total for all three)

Think of it like rooms in a house - each room (orbital) has a shape and can hold a certain number of people (electrons).`,
        helpfulTips: [
          "s-orbitals are spherical (ball-shaped)",
          "p-orbitals are dumbbell-shaped (two lobes)",
          "Each orbital holds max 2 electrons"
        ],
        visualType: 'orbital-shapes-detailed',
        knowledgeChecks: [
          { id: 'ss1', question: "What shape is an s-orbital?", options: ["Figure-8", "Spherical (ball)", "Cloverleaf", "Ring"], correct: 1, explanation: "Spherical! The electron can be at any angle from the nucleus - it's like a fuzzy ball." },
          { id: 'ss2', question: "What shape is a p-orbital?", options: ["Sphere", "Dumbbell/figure-8", "Cube", "Triangle"], correct: 1, explanation: "Dumbbell or figure-8! Two lobes on opposite sides of the nucleus." }
        ]
      },
      {
        id: 'carbon-orbitals',
        title: "Carbon's Electron Address",
        wisdom: "Carbon's 6 electrons live in specific orbitals - this arrangement makes life possible.",
        explanation: `Why does carbon form exactly 4 bonds? The answer is quantum mechanical and beautiful.

CARBON'S GROUND STATE: 1s² 2s² 2p²
• 1s² = First shell, 2 electrons (complete)
• 2s² = Second shell s-orbital, 2 electrons  
• 2p² = Second shell p-orbitals, 2 electrons in different orbitals

In its ground state, carbon could only form 2 bonds (using the 2 unpaired p-electrons).

BUT HERE'S THE QUANTUM MAGIC:

ELECTRON PROMOTION: Carbon "promotes" one 2s electron to an empty 2p orbital.
• Cost: Energy required to promote the electron
• Benefit: Now carbon has 4 unpaired electrons!

New configuration: 1s² 2s¹ 2p³ (one electron in each of four orbitals)

HYBRIDIZATION: These 4 orbitals mix to form 4 equivalent sp³ hybrid orbitals, each pointing toward the corners of a tetrahedron.

THE ENERGY PAYOFF: 
• Promotion costs energy
• BUT forming 4 bonds instead of 2 releases MORE energy
• Net result: Lower total energy = more stable molecule

This is why methane (CH₄) is stable, not CH₂!

Carbon doesn't form 4 bonds because of "empty spots" - it forms 4 bonds because the energy gained from forming 4 bonds exceeds the energy cost of promotion and hybridization.`,
        alternateExplanation: `Think of carbon as an energy investor:

STARTING POSITION (1s² 2s² 2p²):
• Can form 2 bonds with unpaired p-electrons
• Energy released: Let's say 2 units

CARBON'S INVESTMENT STRATEGY:
• Spend 1 unit of energy to promote an s-electron to p-orbital
• Now has 4 unpaired electrons
• Forms 4 bonds instead of 2
• Energy released: 4 units

NET PROFIT: 4 units gained - 1 unit spent = 3 units net gain!

The promoted, hybridized state is more stable than the ground state because the energy math works out favorably.

This is why carbon always forms 4 bonds in organic molecules - it's the most energetically favorable configuration.`,
        helpfulTips: [
          "Ground state carbon (1s² 2s² 2p²) has only 2 unpaired electrons",
          "Electron promotion (2s → 2p) creates 4 unpaired electrons",
          "4 bonds release more energy than promotion costs",
          "sp³ hybridization creates 4 equivalent bonding orbitals"
        ],
        visualType: 'carbon-orbital-filling',
        knowledgeChecks: [
          { id: 'co1', question: "In carbon's ground state, how many unpaired electrons are available for bonding?", options: ["1", "2", "3", "4"], correct: 1, explanation: "Only 2! Carbon has 1s² 2s² 2p², so only the 2 p-electrons are unpaired and available for bonding." },
          { id: 'co2', question: "Why does carbon form 4 bonds instead of 2?", options: ["It has 4 empty spots", "Energy gained from 4 bonds exceeds promotion cost", "It's the biggest atom", "It has no choice"], correct: 1, explanation: "Energy economics! The energy released by forming 4 bonds is greater than the energy cost of promoting an electron and hybridizing." }
        ]
      }
    ]
  },
  {
    title: "Module 3: The Rules of Bonding",
    concepts: [
      {
        id: 'stability-drive',
        title: 'Why Atoms Connect',
        wisdom: "Atoms bond because it lowers their energy. Nature always seeks the lowest energy state.",
        explanation: `Why do atoms bond at all?

The real answer: ENERGY.

Atoms bond because the bonded state has LOWER ENERGY than separate atoms. Nature always moves toward lower energy - it's the most fundamental rule.

When two hydrogen atoms approach an oxygen atom to form water (H₂O), energy is RELEASED. This is an exothermic reaction - the bonded molecule is more stable than the separate atoms.

The "octet rule" is really about energy:
• Full outer shells = lowest energy configuration
• Incomplete shells = higher energy, less stable
• Bonding fills shells AND releases energy

Think of it like a ball rolling downhill:
• Separate atoms = ball at top (high energy, unstable)
• Bonded molecule = ball in valley (low energy, stable)
• The energy difference is released as heat!

Two ways atoms lower their energy:

Option 1: TRANSFER electrons (ionic bonding)
• Sodium gives away 1 electron to chlorine
• Both achieve full outer shells
• Energy is released → stable salt crystal forms

Option 2: SHARE electrons (covalent bonding)
• Carbon shares electrons with other atoms
• Shared electrons count for both atoms
• Lower energy state achieved together

Carbon loves to share - forming 4 covalent bonds gives it the lowest energy, most stable configuration!`,
        alternateExplanation: `Atoms bond because bonding releases energy and creates stability.

Think of two magnets snapping together - they WANT to connect because that's the lower energy state. You'd have to ADD energy to pull them apart.

Same with atoms! When hydrogen and oxygen form water:
• Separate H + H + O = higher energy
• Bonded H₂O = lower energy
• The difference is released as heat (that's why combustion is hot!)

The octet rule is just a shortcut for saying "8 electrons = lowest energy configuration."

Carbon has 4 electrons and 4 empty spots. By forming 4 bonds, it reaches its lowest possible energy state - maximum stability!`,
        helpfulTips: [
          "Bonding releases energy - that's why it happens spontaneously",
          "Full outer shells (octet) = lowest energy = most stable",
          "Exothermic reactions release energy when bonds form",
          "Carbon forms 4 covalent bonds to reach its lowest energy state"
        ],
        visualType: 'octet-sharing',
        knowledgeChecks: [
          { id: 'sd1', question: "Why do atoms form bonds?", options: ["To become heavier", "To reach a lower energy state", "To release protons", "Random chance"], correct: 1, explanation: "To reach lower energy! Bonded atoms are more stable because they have less energy than separate atoms." },
          { id: 'sd2', question: "When water forms from hydrogen and oxygen, energy is:", options: ["Absorbed (endothermic)", "Released (exothermic)", "Destroyed", "Unchanged"], correct: 1, explanation: "Released! The bonded water molecule has lower energy than separate atoms, so the extra energy is released as heat." }
        ]
      },
      {
        id: 'electronegativity',
        title: 'Tug-of-War for Electrons',
        wisdom: "Not all atoms share equally. Some pull harder, and this changes everything.",
        explanation: `When atoms share electrons, is it always fair? Not quite!

Some atoms are "greedier" - they pull harder on shared electrons. This is called ELECTRONEGATIVITY.

Think of tug-of-war:
• Equal pull → rope stays in middle
• Unequal pull → rope shifts toward stronger puller

ELECTRONEGATIVITY SCALE:
• Fluorine: 4.0 (strongest pull!)
• Oxygen: 3.5 (very strong)
• Carbon: 2.5 (medium)
• Hydrogen: 2.1 (weaker)

In water (H₂O):
• Oxygen: 3.5
• Hydrogen: 2.1
• Difference: 1.4 - significant!

Electrons spend more time near oxygen, creating partial charges:
• Oxygen becomes slightly negative (δ-)
• Hydrogens become slightly positive (δ+)

This is a POLAR BOND.

WHAT IS A DIPOLE?
A dipole is simply a molecule (or bond) with two poles - a positive end and a negative end. Think of a tiny magnet with a + end and a - end.

In water:
• The oxygen end is the negative pole (δ-)
• The hydrogen end is the positive pole (δ+)
• Water is a DIPOLE - it has a permanent separation of charge

This is why water molecules attract each other (positive ends attract negative ends) and why water dissolves so many things!`,
        alternateExplanation: `Some atoms pull harder on shared electrons than others.

It's like tug-of-war - the stronger puller gets the rope closer to them.

In water:
• Oxygen pulls HARD on the shared electrons
• Hydrogen pulls weakly
• So electrons spend more time near oxygen

This makes oxygen slightly negative and hydrogen slightly positive. We call this a "polar" bond.

A DIPOLE is any molecule with a positive end and a negative end - like a tiny bar magnet. Water is a dipole because oxygen is negative and hydrogens are positive.

Dipoles matter because opposite charges attract - this is how water molecules stick together and dissolve other polar molecules!`,
        helpfulTips: [
          "Electronegativity = how strongly an atom pulls on shared electrons",
          "Polar bonds create partial charges (δ+ and δ-)",
          "A DIPOLE has two poles: a positive end and a negative end",
          "Water is a dipole - oxygen is δ- and hydrogens are δ+"
        ],
        visualType: 'electronegativity-tugofwar',
        knowledgeChecks: [
          { id: 'en1', question: "What is electronegativity?", options: ["Number of electrons", "How strongly an atom pulls on shared electrons", "Nuclear charge", "Atom size"], correct: 1, explanation: "It's pulling power! Atoms with high electronegativity tug shared electrons toward themselves." },
          { id: 'en2', question: "What is a dipole?", options: ["An atom with two protons", "A molecule with a positive end and negative end", "A double bond", "Two atoms bonded together"], correct: 1, explanation: "A dipole has two poles - a positive end (δ+) and a negative end (δ-). Water is a classic dipole!" }
        ]
      },
      {
        id: 'bond-types',
        title: 'Single, Double, and Triple Bonds',
        wisdom: "Share more electrons = stronger bond. Simple as that.",
        explanation: `Carbon can share electrons in different ways:

SINGLE BOND (1 pair shared)
• Written: C—C
• FLEXIBLE - atoms can rotate
• Like holding one hand - you can still move

DOUBLE BOND (2 pairs shared)
• Written: C=C
• RIGID - no rotation!
• Shorter and stronger
• Like holding both hands - locked in place

TRIPLE BOND (3 pairs shared)
• Written: C≡C
• Very rigid and very strong
• Shortest carbon-carbon bond

Comparing:
             Length    Strength    Rotation?
Single:      Longest   Weakest     Yes
Double:      Medium    Medium      No
Triple:      Shortest  Strongest   No

Why it matters:
• Fats with single bonds → flexible, often liquid
• Double bonds → more rigid
• DNA backbone → single bonds → can twist and coil`,
        alternateExplanation: `Think of bonds like holding hands:

Single bond: One hand → can still swing arms (flexible)
Double bond: Both hands → harder to move (rigid)
Triple bond: Bear hug → very locked in place

More sharing = stronger bond, shorter distance, less flexibility.

This is why some molecules are floppy (lots of single bonds) and others are stiff (double/triple bonds).`,
        helpfulTips: [
          "Single bonds rotate; double and triple bonds don't",
          "More shared electrons = shorter, stronger bond",
          "Bond type affects whether molecules are flexible or rigid"
        ],
        visualType: 'bond-comparison',
        knowledgeChecks: [
          { id: 'bt1', question: "Which bond is shortest and strongest?", options: ["Single", "Double", "Triple", "All equal"], correct: 2, explanation: "Triple! More shared electrons pull atoms closer together." },
          { id: 'bt2', question: "What makes double bonds different from single?", options: ["Different atoms", "They're rigid - no rotation", "They're weaker", "Only form with hydrogen"], correct: 1, explanation: "Rigidity! Double and triple bonds lock atoms in place. Single bonds allow rotation." }
        ]
      }
    ]
  },
  {
    title: "Module 4: Molecular Shapes",
    concepts: [
      {
        id: 'vsepr-shapes',
        title: 'Why Molecules Have Shapes',
        wisdom: "Electrons repel like cats in a room - they spread out as far as possible.",
        explanation: `Here's a simple rule that predicts ANY molecule's shape:

ELECTRONS REPEL EACH OTHER

That's it! Electron pairs push away from each other, arranging to be as far apart as possible.

This is called VSEPR ("vesper"): Valence Shell Electron Pair Repulsion

Like balloons tied at one point - they naturally spread out.

THE SHAPES:

2 electron groups → LINEAR (180°)
• Straight line

3 electron groups → TRIGONAL PLANAR (120°)
• Flat, Y-shaped

4 electron groups → TETRAHEDRAL (109.5°)
• 3D pyramid-like shape

BUT LONE PAIRS CHANGE THINGS!

Unbonded electrons ("lone pairs") repel MORE strongly:

• 4 groups, 0 lone pairs: Tetrahedral (109.5°)
• 4 groups, 1 lone pair: Pyramidal (~107°)
• 4 groups, 2 lone pairs: BENT (~104.5°)

Water has 2 lone pairs → bent shape!`,
        alternateExplanation: `Electron pairs hate being close together - they push apart like magnets with the same pole.

This pushing determines molecular shapes:

2 pairs → straight line (180° apart)
3 pairs → flat triangle (120° apart)
4 pairs → 3D pyramid (109.5° apart)

But unbonded electrons (lone pairs) push extra hard! They squeeze bonded atoms closer together.

Water has 2 lone pairs that push its hydrogen atoms together, making a bent shape instead of a straight line.`,
        helpfulTips: [
          "Electron pairs repel and spread as far apart as possible",
          "4 bonding pairs = tetrahedral shape (109.5°)",
          "Lone pairs push extra hard, squeezing bonds together"
        ],
        visualType: 'vsepr-shapes',
        knowledgeChecks: [
          { id: 'vs1', question: "Why do molecules have specific shapes?", options: ["Atom sizes", "Electron pairs repel each other", "Random", "Gravity"], correct: 1, explanation: "Electron repulsion! Pairs push apart as far as possible, creating predictable shapes." },
          { id: 'vs2', question: "What shape is methane (CH₄)?", options: ["Linear", "Flat square", "Tetrahedral", "Bent"], correct: 2, explanation: "Tetrahedral! 4 bonding pairs spread out in 3D at 109.5° angles." }
        ]
      },
      {
        id: 'water-structure',
        title: "Water: A Bent Miracle",
        wisdom: "Water's bent shape makes life possible. It's that simple and that profound.",
        explanation: `Let's understand water - arguably life's most important molecule!

WATER (H₂O):
• Oxygen needs 2 electrons
• Each hydrogen needs 1
• They share → 2 O-H bonds

But oxygen has extra electrons!
• 6 outer electrons total
• 2 used for bonding
• 4 left over as TWO LONE PAIRS

So oxygen has 4 electron groups:
• 2 bonding pairs (to H's)
• 2 lone pairs (unbonded)

THE SHAPE:
With 4 groups → starts as tetrahedral
But lone pairs push extra hard → squeezes to 104.5°
Result: BENT shape!

WATER AS A DIPOLE:

Because water is bent, it's a DIPOLE - it has a positive end and a negative end, like a tiny magnet:

• Oxygen end is δ- (negative pole)
• Hydrogen end is δ+ (positive pole)

Each O-H bond is polar (oxygen pulls electrons toward itself). In a bent molecule, these bond dipoles ADD UP instead of canceling out.

If water were linear (straight), the dipoles would point opposite directions and cancel - no polarity!

The bent shape creates a NET DIPOLE, which is why water:
• Dissolves salts and polar molecules
• Forms hydrogen bonds between molecules
• Has high surface tension
• Supports all life on Earth`,
        alternateExplanation: `Water looks simple (H₂O) but its shape is special.

Oxygen has 4 pairs of electrons around it:
• 2 pairs bonded to hydrogens
• 2 pairs just sitting there (lone pairs)

The lone pairs push extra hard on the bonded pairs, squeezing the H-O-H angle to 104.5°.

This makes water BENT, not straight.

Because it's bent, water is a DIPOLE:
• Negative end: oxygen (δ-)
• Positive end: hydrogens (δ+)

Think of water as a tiny magnet with a + end and a - end. This is why water molecules attract each other and dissolve other polar substances.`,
        helpfulTips: [
          "Oxygen has 2 bonding pairs + 2 lone pairs = 4 groups",
          "Lone pairs squeeze the angle to 104.5° → bent shape",
          "Water is a DIPOLE: oxygen is δ-, hydrogens are δ+",
          "Bent shape → dipoles add up → water's special properties"
        ],
        visualType: 'water-detailed',
        knowledgeChecks: [
          { id: 'ws1', question: "Why is water bent, not linear?", options: ["H atoms too big", "Oxygen's lone pairs push bonds together", "Always flexing", "No reason"], correct: 1, explanation: "Lone pairs! Oxygen's two unbonded pairs push extra hard, squeezing the H's together." },
          { id: 'ws2', question: "Why is water a dipole?", options: ["All molecules are dipoles", "Its bent shape makes bond dipoles add up", "Oxygen is heavier", "Hydrogen is lighter"], correct: 1, explanation: "The bent shape! Because water is bent (not linear), the polar O-H bonds add together to create a molecule with a positive end and negative end." }
        ]
      },
      {
        id: 'hybridization-intro',
        title: 'When Orbitals Mix',
        wisdom: "Nature blends orbital shapes to make perfect bonds - like mixing paint colors.",
        explanation: `Here's a puzzle: Carbon has different shaped orbitals (spherical s, dumbbell p). But in methane, all 4 C-H bonds are IDENTICAL.

How can different orbitals make identical bonds?

THE ANSWER: HYBRIDIZATION

When carbon bonds, its orbitals BLEND together like mixing paint!

Think of it like this:
• Blue paint (s orbital) + Yellow paint (p orbitals) = Green paint (hybrid orbitals)
• The result is something NEW with properties of both!

sp³ HYBRIDIZATION (what carbon does in methane):

Mix: 1 s orbital + 3 p orbitals
Result: 4 identical sp³ hybrid orbitals

These 4 new orbitals:
• Are all the same shape
• Point toward corners of a tetrahedron
• Are 109.5° apart
• Each forms one identical bond

This is why methane (CH₄) is perfectly tetrahedral with 4 equal bonds!

Carbon "remixes" its orbitals to create the perfect bonding arrangement.`,
        alternateExplanation: `Carbon has different types of orbitals (s = sphere, p = dumbbell).

But when it bonds, it mixes them together - like mixing paint colors to get a new color!

1 blue (s) + 3 yellow (p) = 4 green (sp³ hybrids)

These 4 new "green" orbitals are all identical and point to the corners of a tetrahedron.

That's why methane (CH₄) has 4 identical bonds at 109.5° angles - carbon remixed its orbitals to make them all the same!`,
        helpfulTips: [
          "Hybridization = mixing orbital types to make new, equivalent orbitals",
          "sp³ = 1 s + 3 p → 4 identical hybrids",
          "This explains why methane has 4 identical bonds"
        ],
        visualType: 'hybridization-visual',
        knowledgeChecks: [
          { id: 'hi1', question: "What is hybridization?", options: ["Atoms combining", "Orbitals mixing to form new equivalent orbitals", "Electrons changing charge", "Breaking bonds"], correct: 1, explanation: "Orbital mixing! Different orbital types blend to create new, identical hybrid orbitals." },
          { id: 'hi2', question: "In methane, carbon uses what hybridization?", options: ["sp", "sp²", "sp³", "None"], correct: 2, explanation: "sp³! One s + three p = four identical hybrid orbitals pointing to tetrahedron corners." }
        ]
      }
    ]
  }
];

// ============================================
// VISUALIZATIONS
// ============================================

const StardustJourneyVisual = () => (
  <div className="bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900 rounded-xl p-6">
    <div className="flex flex-col items-center space-y-3">
      <div className="text-center"><div className="text-4xl">⭐</div><p className="text-yellow-200 text-xs">Giant Star</p></div>
      <div className="text-xl text-yellow-400 animate-pulse">↓ fusion ↓</div>
      <div className="text-center"><div className="text-4xl">💥</div><p className="text-orange-200 text-xs">Supernova!</p></div>
      <div className="text-xl text-orange-400 animate-pulse">↓ scatter ↓</div>
      <div className="text-center"><div className="text-3xl">✨ ✨ ✨</div><p className="text-purple-200 text-xs">Stardust</p></div>
      <div className="text-xl text-purple-400 animate-pulse">↓ gravity ↓</div>
      <div className="text-center"><div className="text-4xl">🌍</div><p className="text-blue-200 text-xs">Earth Forms</p></div>
      <div className="text-xl text-blue-400 animate-pulse">↓ chemistry ↓</div>
      <div className="text-center"><div className="text-4xl">👤</div><p className="text-green-200 text-xs font-bold">YOU!</p></div>
    </div>
  </div>
);

const StarFusionVisual = () => (
  <div className="bg-gradient-to-r from-orange-900 via-red-900 to-orange-900 rounded-xl p-6">
    <p className="text-center text-orange-200 text-sm mb-4">Inside a Star: Triple-Alpha Process</p>
    <div className="flex items-center justify-center space-x-2 flex-wrap">
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-xl">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-xl">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-2xl mx-2">→</span>
      <div className="bg-gray-800 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold text-lg border-2 border-gray-600">C</div>
      <span className="text-white text-xl ml-2">+ ⚡</span>
    </div>
    <p className="text-center text-orange-200 text-xs mt-4">3 Helium → 1 Carbon + Energy</p>
    <p className="text-center text-orange-300 text-xs">Temperature: ~100,000,000°C</p>
  </div>
);

const CarbonAtomLabeledVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="relative w-full h-48 flex items-center justify-center">
      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg z-10">
        <div className="text-center"><div className="text-white text-xs font-bold">6p+</div><div className="text-white text-xs">6n</div></div>
      </div>
      <div className="absolute w-40 h-40 rounded-full border-2 border-dashed border-blue-400/30" />
      <div className="absolute w-32 h-32 rounded-full border-2 border-dashed border-blue-400/30" />
      {[15,85,50,50,30,70].map((top,i) => (
        <div key={i} className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: `${top}%`, left: i < 2 ? '50%' : i < 4 ? (i%2 ? '85%' : '15%') : (i%2 ? '75%' : '25%')}} />
      ))}
    </div>
    <div className="flex justify-center space-x-6 mt-4 text-xs">
      <div className="flex items-center"><div className="w-3 h-3 bg-red-500 rounded-full mr-2" /><span className="text-gray-300">Protons (+)</span></div>
      <div className="flex items-center"><div className="w-3 h-3 bg-gray-400 rounded-full mr-2" /><span className="text-gray-300">Neutrons</span></div>
      <div className="flex items-center"><div className="w-3 h-3 bg-blue-400 rounded-full mr-2" /><span className="text-gray-300">Electrons (-)</span></div>
    </div>
  </div>
);

const ProbabilityCloudVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="flex justify-around items-center">
      <div className="text-center">
        <div className="text-red-400 text-2xl mb-2">❌</div>
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 flex items-center justify-center"><div className="w-4 h-4 bg-orange-500 rounded-full" /></div>
          <svg className="w-full h-full"><ellipse cx="40" cy="40" rx="35" ry="35" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4,4" /></svg>
          <div className="absolute w-3 h-3 bg-blue-400 rounded-full" style={{top: '10%', left: '45%'}} />
        </div>
        <p className="text-gray-400 text-xs mt-2">NOT a fixed orbit</p>
      </div>
      <div className="text-2xl text-gray-500">→</div>
      <div className="text-center">
        <div className="text-green-400 text-2xl mb-2">✓</div>
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 flex items-center justify-center"><div className="w-4 h-4 bg-orange-500 rounded-full z-10" /></div>
          <div className="absolute inset-0 bg-blue-500/10 rounded-full" />
          <div className="absolute inset-2 bg-blue-500/20 rounded-full" />
          <div className="absolute inset-4 bg-blue-500/30 rounded-full" />
          <div className="absolute inset-6 bg-blue-500/40 rounded-full" />
        </div>
        <p className="text-gray-400 text-xs mt-2">Probability cloud!</p>
      </div>
    </div>
    <p className="text-center text-blue-300 text-xs mt-4">Denser = higher probability of finding electron</p>
  </div>
);

const OrbitalShapesDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Atomic Orbital Shapes</p>
    <div className="flex justify-around items-start">
      {/* S orbital - spherical with electron density gradient */}
      <div className="text-center">
        <svg viewBox="0 0 100 100" className="w-24 h-24 mx-auto">
          <defs>
            <radialGradient id="sOrbitalGrad" cx="40%" cy="40%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
              <stop offset="40%" stopColor="#60a5fa" stopOpacity="0.6" />
              <stop offset="70%" stopColor="#93c5fd" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#dbeafe" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Outer probability cloud */}
          <circle cx="50" cy="50" r="42" fill="url(#sOrbitalGrad)" />
          {/* Inner high probability region */}
          <circle cx="50" cy="50" r="25" fill="#3b82f6" opacity="0.4" />
          {/* Nucleus */}
          <circle cx="50" cy="50" r="5" fill="#f97316" />
          <circle cx="50" cy="50" r="3" fill="#fdba74" />
        </svg>
        <p className="text-blue-300 text-sm font-bold mt-2">s orbital</p>
        <p className="text-gray-400 text-xs">Spherical symmetry</p>
        <p className="text-gray-500 text-xs">holds 2 electrons</p>
      </div>
      
      {/* P orbital - realistic dumbbell with 3D shading */}
      <div className="text-center">
        <svg viewBox="0 0 80 120" className="w-20 h-28 mx-auto">
          <defs>
            <radialGradient id="pLobeTop" cx="50%" cy="70%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
            </radialGradient>
            <radialGradient id="pLobeBottom" cx="50%" cy="30%">
              <stop offset="0%" stopColor="#c084fc" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#a855f7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
            </radialGradient>
          </defs>
          {/* Top lobe with 3D effect */}
          <ellipse cx="40" cy="28" rx="22" ry="26" fill="url(#pLobeTop)" />
          <ellipse cx="38" cy="24" rx="10" ry="12" fill="#d8b4fe" opacity="0.5" />
          {/* Bottom lobe with 3D effect */}
          <ellipse cx="40" cy="92" rx="22" ry="26" fill="url(#pLobeBottom)" />
          <ellipse cx="38" cy="96" rx="10" ry="12" fill="#d8b4fe" opacity="0.5" />
          {/* Node plane indicator */}
          <line x1="15" y1="60" x2="65" y2="60" stroke="#6b7280" strokeWidth="1" strokeDasharray="3,2" />
          <text x="68" y="63" fill="#9ca3af" fontSize="7">node</text>
          {/* Nucleus */}
          <circle cx="40" cy="60" r="5" fill="#f97316" />
          <circle cx="40" cy="60" r="3" fill="#fdba74" />
        </svg>
        <p className="text-purple-300 text-sm font-bold">p orbital</p>
        <p className="text-gray-400 text-xs">Dumbbell shape</p>
        <p className="text-gray-500 text-xs">3 orientations (px, py, pz)</p>
      </div>
    </div>
    <p className="text-center text-gray-500 text-xs mt-3">Color intensity shows electron probability density</p>
  </div>
);

// FIXED: Correct orbital filling diagram for 1s² 2s² 2p²
const CarbonOrbitalFillingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Carbon: 1s² 2s² 2p²</p>
    <div className="space-y-3">
      {/* 1s orbital - 2 electrons */}
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-blue-300 font-mono font-bold w-12">1s²</span>
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-blue-500 rounded border-2 border-blue-400 flex items-center justify-center">
            <span className="text-white text-sm">↑↓</span>
          </div>
        </div>
        <span className="text-green-400 text-xs font-bold">FULL</span>
      </div>
      {/* 2s orbital - 2 electrons */}
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-purple-300 font-mono font-bold w-12">2s²</span>
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-purple-500 rounded border-2 border-purple-400 flex items-center justify-center">
            <span className="text-white text-sm">↑↓</span>
          </div>
        </div>
        <span className="text-green-400 text-xs font-bold">FULL</span>
      </div>
      {/* 2p orbitals - 2 electrons in separate orbitals (Hund's rule) */}
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-orange-300 font-mono font-bold w-12">2p²</span>
        <div className="flex space-x-1">
          <div className="w-8 h-8 bg-orange-500 rounded border-2 border-orange-400 flex items-center justify-center">
            <span className="text-white text-sm">↑</span>
          </div>
          <div className="w-8 h-8 bg-orange-500 rounded border-2 border-orange-400 flex items-center justify-center">
            <span className="text-white text-sm">↑</span>
          </div>
          <div className="w-8 h-8 border-2 border-dashed border-gray-500 rounded flex items-center justify-center">
            <span className="text-gray-500 text-xs">empty</span>
          </div>
        </div>
        <span className="text-yellow-400 text-xs font-bold">2 UNPAIRED → CAN PROMOTE!</span>
      </div>
    </div>
    <div className="mt-4 bg-yellow-500/20 rounded-lg p-3 text-center">
      <p className="text-yellow-300 text-sm">Ground state: Only <strong>2 unpaired electrons</strong> available for bonding</p>
      <p className="text-green-300 text-sm">Solution: <strong>Promote 2s → 2p + hybridize → 4 bonds!</strong></p>
    </div>
  </div>
);

const OctetSharingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Sharing to Complete the Octet</p>
    <div className="flex items-center justify-center space-x-3">
      <div className="text-center">
        <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center border-4 border-gray-600"><span className="text-white font-bold">C</span></div>
        <p className="text-gray-400 text-xs mt-1">has 4</p>
        <p className="text-yellow-300 text-xs">needs 4</p>
      </div>
      <span className="text-gray-400 text-xl">+</span>
      <div className="flex flex-col space-y-1">
        {[1,2,3,4].map(i => (<div key={i} className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>))}
      </div>
      <span className="text-gray-400 text-xl">→</span>
      <div className="text-center">
        <div className="relative w-20 h-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center z-10"><span className="text-white font-bold text-sm">C</span></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center"><span className="text-gray-800 font-bold text-xs">H</span></div>
        </div>
        <p className="text-green-400 text-xs mt-1">CH₄</p>
      </div>
    </div>
  </div>
);

const ElectronegativityTugOfWarVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Electronegativity: Tug-of-War for Electrons</p>
    <svg viewBox="0 0 280 120" className="w-full max-w-sm mx-auto mb-4">
      <defs>
        <radialGradient id="oxygenAtom" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="100%" stopColor="#dc2626" />
        </radialGradient>
        <radialGradient id="hydrogenAtom" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#f3f4f6" />
          <stop offset="100%" stopColor="#9ca3af" />
        </radialGradient>
        {/* Electron density gradient - shifted toward oxygen */}
        <linearGradient id="electronCloud" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.8" />
          <stop offset="40%" stopColor="#60a5fa" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      
      {/* Bond/rope */}
      <rect x="70" y="52" width="140" height="8" fill="#4b5563" rx="4" />
      
      {/* Electron cloud shifted toward O */}
      <ellipse cx="110" cy="56" rx="45" ry="20" fill="url(#electronCloud)" />
      
      {/* Electron pair indicator */}
      <circle cx="100" cy="56" r="6" fill="#3b82f6" />
      <circle cx="115" cy="56" r="6" fill="#3b82f6" />
      
      {/* Oxygen - stronger pull */}
      <circle cx="50" cy="56" r="28" fill="url(#oxygenAtom)" />
      <text x="50" y="52" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">O</text>
      <text x="50" y="68" textAnchor="middle" fill="#fecaca" fontSize="11">δ−</text>
      
      {/* Pull arrows for O - bigger */}
      <path d="M 20 56 L 8 56 M 12 50 L 8 56 L 12 62" stroke="#ef4444" strokeWidth="3" fill="none" />
      <path d="M 25 40 L 15 32" stroke="#ef4444" strokeWidth="2" fill="none" />
      <path d="M 25 72 L 15 80" stroke="#ef4444" strokeWidth="2" fill="none" />
      
      {/* Hydrogen - weaker pull */}
      <circle cx="230" cy="56" r="22" fill="url(#hydrogenAtom)" />
      <text x="230" y="52" textAnchor="middle" fill="#374151" fontSize="16" fontWeight="bold">H</text>
      <text x="230" y="66" textAnchor="middle" fill="#60a5fa" fontSize="10">δ+</text>
      
      {/* Small pull arrow for H */}
      <path d="M 255 56 L 262 56 M 259 52 L 262 56 L 259 60" stroke="#9ca3af" strokeWidth="2" fill="none" />
      
      {/* Labels */}
      <text x="50" y="100" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="bold">EN: 3.5</text>
      <text x="50" y="112" textAnchor="middle" fill="#f87171" fontSize="9">STRONG PULL</text>
      <text x="230" y="100" textAnchor="middle" fill="#9ca3af" fontSize="11">EN: 2.1</text>
      <text x="230" y="112" textAnchor="middle" fill="#9ca3af" fontSize="9">weak pull</text>
      
      {/* Difference indicator */}
      <text x="140" y="20" textAnchor="middle" fill="#fbbf24" fontSize="10">ΔEN = 1.4 → Polar Bond</text>
    </svg>
    <div className="bg-gradient-to-r from-red-900/30 to-blue-900/30 rounded-lg p-3 text-center">
      <p className="text-gray-200 text-sm">Electrons spend more time near oxygen</p>
      <p className="text-gray-300 text-xs mt-1">Creating a <span className="text-blue-300 font-bold">DIPOLE</span> - a molecule with + and − ends</p>
    </div>
  </div>
);

const BondComparisonVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Bond Types</p>
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="w-6 h-1 bg-gray-400" />
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div className="text-right"><p className="text-gray-300 text-sm">Single</p><p className="text-green-400 text-xs">Flexible ↻</p></div>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="flex flex-col space-y-0.5"><div className="w-5 h-1 bg-blue-400" /><div className="w-5 h-1 bg-blue-400" /></div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div className="text-right"><p className="text-blue-300 text-sm">Double</p><p className="text-yellow-400 text-xs">Rigid 🔒</p></div>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
          <div className="flex flex-col space-y-0.5"><div className="w-4 h-1 bg-purple-400" /><div className="w-4 h-1 bg-purple-400" /><div className="w-4 h-1 bg-purple-400" /></div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs">C</div>
        </div>
        <div className="text-right"><p className="text-purple-300 text-sm">Triple</p><p className="text-orange-400 text-xs">Very rigid 🔒🔒</p></div>
      </div>
    </div>
  </div>
);

const VSEPRShapesVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Molecular Shapes from VSEPR Theory</p>
    <div className="grid grid-cols-2 gap-4">
      {/* Linear - 180° */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-850 rounded-lg p-4 text-center">
        <svg viewBox="0 0 120 60" className="w-full h-16 mx-auto mb-2">
          {/* Left atom */}
          <defs>
            <radialGradient id="atomGray" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#e5e7eb" />
              <stop offset="100%" stopColor="#6b7280" />
            </radialGradient>
            <radialGradient id="atomBlue" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="30" r="12" fill="url(#atomGray)" />
          {/* Bond */}
          <rect x="32" y="27" width="26" height="6" fill="url(#atomGray)" rx="2" />
          {/* Central atom */}
          <circle cx="60" cy="30" r="14" fill="url(#atomBlue)" />
          {/* Bond */}
          <rect x="62" y="27" width="26" height="6" fill="url(#atomGray)" rx="2" />
          {/* Right atom */}
          <circle cx="100" cy="30" r="12" fill="url(#atomGray)" />
          {/* Angle indicator */}
          <text x="60" y="55" textAnchor="middle" fill="#fbbf24" fontSize="10">180°</text>
        </svg>
        <p className="text-gray-200 text-sm font-bold">Linear</p>
        <p className="text-gray-400 text-xs">2 groups • CO₂, BeCl₂</p>
      </div>

      {/* Trigonal Planar - 120° */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-850 rounded-lg p-4 text-center">
        <svg viewBox="0 0 100 80" className="w-full h-16 mx-auto mb-2">
          <defs>
            <radialGradient id="atomGreen" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#16a34a" />
            </radialGradient>
          </defs>
          {/* Central atom */}
          <circle cx="50" cy="40" r="12" fill="url(#atomGreen)" />
          {/* Top atom and bond */}
          <line x1="50" y1="28" x2="50" y2="10" stroke="#9ca3af" strokeWidth="4" />
          <circle cx="50" cy="8" r="8" fill="url(#atomGray)" />
          {/* Bottom left */}
          <line x1="40" y1="48" x2="22" y2="65" stroke="#9ca3af" strokeWidth="4" />
          <circle cx="18" cy="68" r="8" fill="url(#atomGray)" />
          {/* Bottom right */}
          <line x1="60" y1="48" x2="78" y2="65" stroke="#9ca3af" strokeWidth="4" />
          <circle cx="82" cy="68" r="8" fill="url(#atomGray)" />
          <text x="50" y="78" textAnchor="middle" fill="#fbbf24" fontSize="9">120°</text>
        </svg>
        <p className="text-gray-200 text-sm font-bold">Trigonal Planar</p>
        <p className="text-gray-400 text-xs">3 groups • BF₃, NO₃⁻</p>
      </div>

      {/* Tetrahedral - 109.5° */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-850 rounded-lg p-4 text-center">
        <svg viewBox="0 0 100 90" className="w-full h-20 mx-auto mb-2">
          <defs>
            <radialGradient id="atomCarbon" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#4b5563" />
              <stop offset="100%" stopColor="#1f2937" />
            </radialGradient>
          </defs>
          {/* Back bonds (dashed to show 3D) */}
          <line x1="50" y1="45" x2="25" y2="70" stroke="#6b7280" strokeWidth="3" strokeDasharray="4,2" />
          <line x1="50" y1="45" x2="75" y2="70" stroke="#6b7280" strokeWidth="3" strokeDasharray="4,2" />
          {/* Front bonds */}
          <line x1="50" y1="45" x2="50" y2="15" stroke="#9ca3af" strokeWidth="4" />
          <line x1="50" y1="45" x2="20" y2="35" stroke="#9ca3af" strokeWidth="4" />
          <line x1="50" y1="45" x2="80" y2="35" stroke="#9ca3af" strokeWidth="4" />
          {/* Atoms */}
          <circle cx="50" cy="15" r="8" fill="url(#atomGray)" />
          <circle cx="20" cy="35" r="8" fill="url(#atomGray)" />
          <circle cx="80" cy="35" r="8" fill="url(#atomGray)" />
          <circle cx="25" cy="70" r="7" fill="#9ca3af" opacity="0.6" />
          <circle cx="75" cy="70" r="7" fill="#9ca3af" opacity="0.6" />
          {/* Central */}
          <circle cx="50" cy="45" r="12" fill="url(#atomCarbon)" />
          <text x="50" y="48" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">C</text>
          <text x="50" y="88" textAnchor="middle" fill="#fbbf24" fontSize="9">109.5°</text>
        </svg>
        <p className="text-gray-200 text-sm font-bold">Tetrahedral</p>
        <p className="text-gray-400 text-xs">4 groups • CH₄, NH₄⁺</p>
      </div>

      {/* Bent - 104.5° (Water) */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-850 rounded-lg p-4 text-center">
        <svg viewBox="0 0 100 80" className="w-full h-20 mx-auto mb-2">
          <defs>
            <radialGradient id="atomOxygen" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#f87171" />
              <stop offset="100%" stopColor="#dc2626" />
            </radialGradient>
            <radialGradient id="atomHydrogen" cx="30%" cy="30%">
              <stop offset="0%" stopColor="#f3f4f6" />
              <stop offset="100%" stopColor="#9ca3af" />
            </radialGradient>
          </defs>
          {/* Lone pairs (electron clouds) */}
          <ellipse cx="50" cy="20" rx="8" ry="12" fill="#a855f7" opacity="0.3" />
          <ellipse cx="50" cy="65" rx="8" ry="10" fill="#a855f7" opacity="0.3" />
          {/* Bonds */}
          <line x1="42" y1="38" x2="22" y2="28" stroke="#9ca3af" strokeWidth="4" />
          <line x1="58" y1="38" x2="78" y2="28" stroke="#9ca3af" strokeWidth="4" />
          {/* Oxygen */}
          <circle cx="50" cy="42" r="14" fill="url(#atomOxygen)" />
          <text x="50" y="46" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">O</text>
          <text x="50" y="56" textAnchor="middle" fill="#fca5a5" fontSize="8">δ-</text>
          {/* Hydrogens */}
          <circle cx="18" cy="25" r="10" fill="url(#atomHydrogen)" />
          <text x="18" y="29" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="bold">H</text>
          <text x="8" y="18" fill="#60a5fa" fontSize="8">δ+</text>
          <circle cx="82" cy="25" r="10" fill="url(#atomHydrogen)" />
          <text x="82" y="29" textAnchor="middle" fill="#374151" fontSize="10" fontWeight="bold">H</text>
          <text x="92" y="18" fill="#60a5fa" fontSize="8">δ+</text>
          {/* Angle */}
          <text x="50" y="78" textAnchor="middle" fill="#fbbf24" fontSize="9">104.5°</text>
        </svg>
        <p className="text-gray-200 text-sm font-bold">Bent (Water)</p>
        <p className="text-gray-400 text-xs">4 groups, 2 lone pairs → H₂O</p>
      </div>
    </div>
    <p className="text-center text-purple-300 text-xs mt-3">Lone pairs (purple clouds) push harder, reducing bond angles</p>
  </div>
);

const WaterDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Water: The Bent Dipole</p>
    <svg viewBox="0 0 200 160" className="w-full max-w-xs mx-auto">
      <defs>
        <radialGradient id="oxygenGrad" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="50%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
        <radialGradient id="hydrogenGrad" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#e5e7eb" />
          <stop offset="100%" stopColor="#9ca3af" />
        </radialGradient>
        <radialGradient id="lonePairGrad" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        {/* Arrow marker for dipole */}
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
        </marker>
      </defs>
      
      {/* Lone pair electron clouds */}
      <ellipse cx="100" cy="35" rx="18" ry="25" fill="url(#lonePairGrad)" />
      <ellipse cx="100" cy="125" rx="16" ry="20" fill="url(#lonePairGrad)" />
      <text x="130" y="30" fill="#c084fc" fontSize="10">lone</text>
      <text x="130" y="42" fill="#c084fc" fontSize="10">pairs</text>
      
      {/* Bonds with gradient to show polarity */}
      <line x1="78" y1="68" x2="45" y2="48" stroke="#d1d5db" strokeWidth="8" strokeLinecap="round" />
      <line x1="122" y1="68" x2="155" y2="48" stroke="#d1d5db" strokeWidth="8" strokeLinecap="round" />
      
      {/* Oxygen atom */}
      <circle cx="100" cy="75" r="28" fill="url(#oxygenGrad)" />
      <text x="100" y="72" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">O</text>
      <text x="100" y="88" textAnchor="middle" fill="#fecaca" fontSize="12">δ−</text>
      
      {/* Hydrogen atoms */}
      <circle cx="38" cy="42" r="18" fill="url(#hydrogenGrad)" />
      <text x="38" y="47" textAnchor="middle" fill="#374151" fontSize="16" fontWeight="bold">H</text>
      <text x="20" y="30" fill="#93c5fd" fontSize="11">δ+</text>
      
      <circle cx="162" cy="42" r="18" fill="url(#hydrogenGrad)" />
      <text x="162" y="47" textAnchor="middle" fill="#374151" fontSize="16" fontWeight="bold">H</text>
      <text x="180" y="30" fill="#93c5fd" fontSize="11">δ+</text>
      
      {/* Angle arc */}
      <path d="M 60 55 Q 100 75 140 55" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4,2" />
      <text x="100" y="65" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="bold">104.5°</text>
      
      {/* Net dipole arrow */}
      <line x1="100" y1="110" x2="100" y2="145" stroke="#60a5fa" strokeWidth="3" markerEnd="url(#arrowhead)" />
      <text x="100" y="158" textAnchor="middle" fill="#60a5fa" fontSize="10">net dipole</text>
    </svg>
    <div className="mt-3 text-center">
      <p className="text-blue-300 text-sm">Bent shape → dipoles don't cancel → polar molecule!</p>
    </div>
  </div>
);

// IMPROVED: Simpler hybridization visual with paint mixing analogy
const HybridizationVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-4">Hybridization = Mixing Orbitals (Like Paint!)</p>
    <div className="space-y-4">
      {/* Before mixing */}
      <div className="bg-slate-800 rounded-lg p-3">
        <p className="text-gray-400 text-xs mb-2 text-center">BEFORE: Different orbital types</p>
        <div className="flex items-center justify-center space-x-3">
          <div className="text-center">
            <div className="w-10 h-10 bg-blue-500 rounded-full mx-auto" />
            <p className="text-blue-300 text-xs mt-1">1 × s</p>
            <p className="text-gray-500 text-xs">(sphere)</p>
          </div>
          <span className="text-gray-400 text-xl">+</span>
          <div className="text-center">
            <div className="flex space-x-1">
              <div className="w-6 h-10 bg-yellow-500 rounded-full" />
              <div className="w-6 h-10 bg-yellow-500 rounded-full" />
              <div className="w-6 h-10 bg-yellow-500 rounded-full" />
            </div>
            <p className="text-yellow-300 text-xs mt-1">3 × p</p>
            <p className="text-gray-500 text-xs">(dumbbells)</p>
          </div>
        </div>
      </div>
      
      {/* Arrow */}
      <div className="text-center text-2xl text-green-400">↓ mix together ↓</div>
      
      {/* After mixing */}
      <div className="bg-slate-800 rounded-lg p-3">
        <p className="text-gray-400 text-xs mb-2 text-center">AFTER: 4 identical hybrid orbitals</p>
        <div className="flex items-center justify-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-yellow-400 rounded-full shadow-lg" />
        </div>
        <p className="text-green-300 text-xs mt-2 text-center font-bold">4 × sp³ hybrids</p>
        <p className="text-gray-400 text-xs text-center">(all identical, pointing to tetrahedron corners)</p>
      </div>
    </div>
    <div className="mt-3 bg-green-500/20 rounded-lg p-2 text-center">
      <p className="text-green-300 text-xs">Blue + Yellow = Green (new color!)</p>
      <p className="text-green-300 text-xs">s + p = sp³ (new orbital type!)</p>
    </div>
  </div>
);

const getVisualization = (type?: string) => {
  switch (type) {
    case 'stardust-journey': return <StardustJourneyVisual />;
    case 'star-fusion': return <StarFusionVisual />;
    case 'carbon-atom-labeled': return <CarbonAtomLabeledVisual />;
    case 'probability-cloud': return <ProbabilityCloudVisual />;
    case 'orbital-shapes-detailed': return <OrbitalShapesDetailedVisual />;
    case 'carbon-orbital-filling': return <CarbonOrbitalFillingVisual />;
    case 'octet-sharing': return <OctetSharingVisual />;
    case 'electronegativity-tugofwar': return <ElectronegativityTugOfWarVisual />;
    case 'bond-comparison': return <BondComparisonVisual />;
    case 'vsepr-shapes': return <VSEPRShapesVisual />;
    case 'water-detailed': return <WaterDetailedVisual />;
    case 'hybridization-visual': return <HybridizationVisual />;
    default: return null;
  }
};

// ============================================
// HELPER COMPONENTS
// ============================================

const NebulaAvatar = ({ size = 'normal', isThinking = false }: { size?: 'small' | 'normal' | 'large', isThinking?: boolean }) => {
  const sizeClasses = { small: 'w-12 h-12', normal: 'w-24 h-24', large: 'w-32 h-32' };
  return (
    <div className={`${sizeClasses[size]} rounded-full relative overflow-hidden ${isThinking ? 'animate-pulse' : ''}`} 
         style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-blue-900" />
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-pink-500/20 to-transparent" />
      <div className="absolute top-[15%] left-[20%] w-1 h-1 bg-white rounded-full animate-pulse" />
      <div className="absolute top-[25%] right-[25%] w-0.5 h-0.5 bg-white rounded-full" />
      <div className="absolute bottom-[20%] left-[30%] w-0.5 h-0.5 bg-white rounded-full animate-pulse" />
      <div className="absolute bottom-[30%] right-[20%] w-1 h-1 bg-yellow-200 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full blur-sm" />
      <div className="absolute inset-[15%] border border-purple-400/20 rounded-full" />
      <div className="absolute inset-[25%] border border-pink-400/20 rounded-full" />
    </div>
  );
};

const ConfidenceMeter = ({ value, onChange }: { value: number, onChange: (v: number) => void }) => {
  const labels = ['Lost', 'Confused', 'Getting it', 'Confident', 'Got this!'];
  const emojis = ['😵', '🤔', '😐', '🙂', '😎'];
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];
  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-bold text-gray-800 text-sm">How are you feeling?</h4>
        <span className="text-2xl">{emojis[value - 1]}</span>
      </div>
      <div className="flex justify-between mb-2">
        {[1, 2, 3, 4, 5].map((level) => (
          <button key={level} onClick={() => onChange(level)} className={`w-10 h-10 rounded-full font-bold text-white transition-all ${value === level ? `${colors[level - 1]} scale-110 ring-4 ring-purple-300` : 'bg-gray-300 hover:bg-gray-400'}`}>{level}</button>
        ))}
      </div>
      <p className="text-center text-sm font-medium text-purple-700">{labels[value - 1]}</p>
    </div>
  );
};

// Student Stats Panel - shows individual student progress
const StudentStatsPanel = ({ stats, userName }: { stats: StudentStats, userName?: string }) => (
  <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg">
    <h3 className="text-lg font-bold mb-4">📊 {userName ? `${userName}'s` : 'Your'} Progress</h3>
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-white/20 rounded-lg p-3 text-center">
        <div className="text-2xl font-bold">{stats.conceptsCompleted}/{stats.totalConcepts}</div>
        <div className="text-xs opacity-80">Concepts Done</div>
      </div>
      <div className="bg-white/20 rounded-lg p-3 text-center">
        <div className="text-2xl font-bold">{stats.avgScore}%</div>
        <div className="text-xs opacity-80">Avg Score</div>
      </div>
      <div className="bg-white/20 rounded-lg p-3 text-center">
        <div className="text-2xl font-bold">{stats.avgConfidence.toFixed(1)}</div>
        <div className="text-xs opacity-80">Confidence</div>
      </div>
      <div className="bg-white/20 rounded-lg p-3 text-center">
        <div className="text-2xl font-bold">{stats.totalTimeMinutes}m</div>
        <div className="text-xs opacity-80">Time Spent</div>
      </div>
    </div>
    <div className="mt-4">
      <div className="flex justify-between text-xs mb-1">
        <span>Journey Progress</span>
        <span>{Math.round((stats.conceptsCompleted / stats.totalConcepts) * 100)}%</span>
      </div>
      <div className="h-2 bg-white/30 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 rounded-full transition-all" style={{ width: `${(stats.conceptsCompleted / stats.totalConcepts) * 100}%` }} />
      </div>
    </div>
  </div>
);

const AdaptiveHelp = ({ concept, onClose }: { concept: Concept, onClose: () => void }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] overflow-y-auto shadow-2xl">
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-4 rounded-t-2xl">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-white">💡 Let Me Help!</h3>
          <button onClick={onClose} className="text-white text-2xl">&times;</button>
        </div>
      </div>
      <div className="p-4 space-y-4">
        <p className="text-gray-700">No worries! Let me explain this differently...</p>
        <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
          <h4 className="font-bold text-amber-800 mb-2">📝 Simpler Explanation</h4>
          <p className="text-gray-700 text-sm whitespace-pre-line">{concept.alternateExplanation}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h4 className="font-bold text-blue-800 mb-2">💡 Quick Tips</h4>
          <ul className="space-y-2">
            {concept.helpfulTips.map((tip, i) => (
              <li key={i} className="text-gray-700 text-sm flex items-start"><span className="text-blue-500 mr-2">•</span>{tip}</li>
            ))}
          </ul>
        </div>
        <button onClick={onClose} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-xl">Got it! Let me try again</button>
      </div>
    </div>
  </div>
);

const LoginScreen = ({ onLogin }: { onLogin: (user: User) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasPlayedSignInPrompt, setHasPlayedSignInPrompt] = useState(false);
  const [isPlayingPrompt, setIsPlayingPrompt] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleAuth = async () => {
    if (!email || !password) { setError('Please enter email and password'); return; }
    if (isSignUp && !name.trim()) { setError('Please enter your name'); return; }
    if (!supabase) { setError('Authentication not configured'); return; }
    setLoading(true);
    setError('');
    try {
      const result = isSignUp 
        ? await supabase.auth.signUp({ email, password, options: { data: { name: name.trim() } } })
        : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
      if (result.data.user) {
        onLogin({ 
          id: result.data.user.id, 
          email: result.data.user.email || email,
          name: result.data.user.user_metadata?.name || name.trim()
        });
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally { setLoading(false); }
  };

  // Play sign-in prompt from supernova
  const playSignInPrompt = async () => {
    if (hasPlayedSignInPrompt || isPlayingPrompt) return;
    try {
      setIsPlayingPrompt(true);
      
      // Add visual effects
      const supernovaContainer = document.getElementById('login-supernova-container');
      const energyRings = document.getElementById('login-energy-rings');
      if (supernovaContainer) supernovaContainer.classList.add('speaking');
      if (energyRings) energyRings.classList.remove('hidden');
      
      const promptText = "Greetings, future scientist! I am Ky'Orda, born in a supernova billions of years ago. Sign in to begin your cosmic journey through organic chemistry, where you'll discover how the same stellar explosion that created me also forged every atom in your body!";
      
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: promptText })
      });
      if (!res.ok) throw new Error('TTS failed');
      const data = await res.json();
      if (!data.audio) throw new Error('No audio');
      
      const audio = new Audio(`data:audio/mp3;base64,${data.audio}`);
      audioRef.current = audio;
      
      audio.onended = () => { 
        setIsPlayingPrompt(false); 
        setHasPlayedSignInPrompt(true);
        
        // Remove effects
        if (supernovaContainer) supernovaContainer.classList.remove('speaking');
        if (energyRings) energyRings.classList.add('hidden');
      };
      
      audio.play();
    } catch (e) {
      console.error('Sign-in prompt TTS error:', e);
      setIsPlayingPrompt(false);
      
      // Remove effects on error
      const supernovaContainer = document.getElementById('login-supernova-container');
      const energyRings = document.getElementById('login-energy-rings');
      if (supernovaContainer) supernovaContainer.classList.remove('speaking');
      if (energyRings) energyRings.classList.add('hidden');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-black text-white overflow-hidden relative">
      
      {/* Deep Space Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-black"></div>
      
      {/* Floating Cosmic Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="particle absolute w-1 h-1 bg-white rounded-full opacity-70" style={{left: '8%', animationDelay: '0s'}}></div>
        <div className="particle absolute w-1.5 h-1.5 bg-yellow-100 rounded-full opacity-80" style={{left: '15%', animationDelay: '4s'}}></div>
        <div className="particle absolute w-0.5 h-0.5 bg-blue-100 rounded-full opacity-60" style={{left: '25%', animationDelay: '8s'}}></div>
        <div className="particle absolute w-1 h-1 bg-purple-100 rounded-full opacity-90" style={{left: '35%', animationDelay: '2s'}}></div>
        <div className="particle absolute w-2 h-2 bg-orange-100 rounded-full opacity-70" style={{left: '50%', animationDelay: '10s'}}></div>
        <div className="particle absolute w-1 h-1 bg-cyan-100 rounded-full opacity-80" style={{left: '65%', animationDelay: '6s'}}></div>
        <div className="particle absolute w-1.5 h-1.5 bg-pink-100 rounded-full opacity-60" style={{left: '75%', animationDelay: '12s'}}></div>
        <div className="particle absolute w-1 h-1 bg-green-100 rounded-full opacity-85" style={{left: '85%', animationDelay: '9s'}}></div>
      </div>
      
      {/* Energy Rings (appear when speaking) */}
      <div id="login-energy-rings" className="absolute inset-0 pointer-events-none hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-white/40 rounded-full animate-ping" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-orange-300/50 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border-2 border-yellow-300/60 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-6 max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4" style={{fontFamily: 'Cinzel, Georgia, serif', textShadow: '4px 4px 8px rgba(0,0,0,0.9), 0 0 20px rgba(255,255,255,0.3)'}}>
            KY'ORDA
          </h1>
          <p className="text-2xl text-gray-100 mb-2" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>
            Your Guide to Organic Chemistry
          </p>
          <p className="text-lg text-gray-200/90 italic" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.8)'}}>
            Confidence to Competency
          </p>
        </div>
        
        {/* Supernova Avatar */}
        <div id="login-supernova-container" className="relative w-64 h-64 rounded-full overflow-hidden mb-8 bg-gradient-to-br from-indigo-900 to-purple-900 border-4 border-white/30 shadow-2xl">
          <iframe 
            title="Ky'Orda Supernova Avatar" 
            src="https://player.vimeo.com/video/1162571379?autoplay=1&loop=1&background=1&muted=1" 
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border-none"
            style={{width: '400px', height: '400px'}}
          ></iframe>
        </div>
        
        {/* Voice Prompt Button */}
        <button 
          onClick={playSignInPrompt}
          disabled={isPlayingPrompt}
          className={`mb-8 flex items-center space-x-3 px-6 py-3 rounded-full transition-all text-lg font-medium border border-white/30 shadow-xl ${
            isPlayingPrompt 
              ? 'bg-purple-500 text-white animate-pulse' 
              : hasPlayedSignInPrompt
                ? 'bg-green-600/80 text-white'
                : 'bg-white/20 text-white hover:bg-white/30'
          }`}
          style={{textShadow: '1px 1px 2px rgba(0,0,0,0.5)'}}
        >
          <span className="text-2xl">
            {isPlayingPrompt ? '🔊' : hasPlayedSignInPrompt ? '⭐' : '🌟'}
          </span>
          <span>
            {isPlayingPrompt ? 'Speaking from the cosmos...' : hasPlayedSignInPrompt ? 'Cosmic greeting complete!' : 'Hear My Cosmic Greeting'}
          </span>
        </button>
        
        {/* Login Form */}
        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-8 w-full max-w-md border border-white/20 shadow-2xl">
          <h2 className="text-xl font-semibold text-center mb-6 text-gray-100">
            {isSignUp ? 'Join the Cosmic Journey' : 'Welcome Back, Stardust'}
          </h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/40 rounded-lg text-red-200 text-sm text-center">
              {error}
            </div>
          )}
          
          <div className="space-y-4">
            {isSignUp && (
              <input
                type="text"
                placeholder="Your cosmic name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-lg bg-white/20 border border-white/30 focus:border-yellow-400 focus:outline-none text-white placeholder-gray-300"
              />
            )}
            
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 rounded-lg bg-white/20 border border-white/30 focus:border-yellow-400 focus:outline-none text-white placeholder-gray-300"
            />
            
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
              className="w-full p-3 rounded-lg bg-white/20 border border-white/30 focus:border-yellow-400 focus:outline-none text-white placeholder-gray-300"
            />
            
            <button
              onClick={handleAuth}
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-lg transition-all shadow-lg ${
                loading 
                  ? 'bg-gray-500 text-gray-300 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-orange-600 to-yellow-500 text-black hover:shadow-xl'
              }`}
            >
              {loading ? 'Connecting to the cosmos...' : isSignUp ? '🚀 Begin My Journey' : '🌟 Return to the Stars'}
            </button>
            
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="w-full text-gray-300 hover:text-white text-sm transition-colors"
            >
              {isSignUp ? 'Already have an account? Sign in' : 'New to the cosmos? Create account'}
            </button>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes particle-float {
          0% { 
            transform: translateY(120vh) translateX(-30px) rotate(0deg); 
            opacity: 0; 
          }
          10%, 90% { opacity: 0.8; }
          100% { 
            transform: translateY(-20vh) translateX(30px) rotate(360deg); 
            opacity: 0; 
          }
        }
        
        .particle {
          animation: particle-float 18s linear infinite;
        }
        
        #login-supernova-container.speaking {
          animation: supernova-glow 1.5s ease-in-out infinite;
        }
        
        @keyframes supernova-glow {
          0%, 100% { 
            filter: brightness(1) saturate(1); 
            box-shadow: 0 0 30px rgba(255,255,255,0.4);
          }
          50% { 
            filter: brightness(1.3) saturate(1.4); 
            box-shadow: 0 0 60px rgba(255,165,0,0.6);
          }
        }
      `}</style>
    </div>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
export default function KyordaApp() {
  const [user, setUser] = useState<User | null>(null);
  const [screen, setScreen] = useState<'learning' | 'stats' | 'complete'>('learning');
  const [currentModule, setCurrentModule] = useState(0);
  const [currentConcept, setCurrentConcept] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [wrongAnswerCount, setWrongAnswerCount] = useState(0);
  const [confidenceLevel, setConfidenceLevel] = useState(3);
  const [showAdaptiveHelp, setShowAdaptiveHelp] = useState(false);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [showChat, setShowChat] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [ttsLoading, setTtsLoading] = useState(false);
  const [ttsError, setTtsError] = useState('');
  const [welcomePlayed, setWelcomePlayed] = useState(false);
  const [userProgress, setUserProgress] = useState<ProgressRecord[]>([]);
  const [studentStats, setStudentStats] = useState<StudentStats>({ conceptsCompleted: 0, totalConcepts: 12, avgScore: 0, avgConfidence: 0, totalTimeMinutes: 0 });
  const [conceptStartTime, setConceptStartTime] = useState(Date.now());
  const [startTime] = useState(Date.now());
  const topRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Jump to any concept
  const jumpToConcept = (moduleIndex: number, conceptIndex: number) => {
    setCurrentModule(moduleIndex);
    setCurrentConcept(conceptIndex);
    setAnswers({});
    setWrongAnswerCount(0);
    setConfidenceLevel(3);
    setShowAdaptiveHelp(false);
    setConceptStartTime(Date.now());
    setShowNav(false);
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const module = modules[currentModule];
  const concept = module?.concepts[currentConcept];
  const totalConcepts = modules.reduce((sum, m) => sum + m.concepts.length, 0);
  const currentConceptIndex = modules.slice(0, currentModule).reduce((sum, m) => sum + m.concepts.length, 0) + currentConcept;
  const allAnswered = concept?.knowledgeChecks.every(kc => answers[kc.id] !== undefined);
  const allCorrect = concept?.knowledgeChecks.every(kc => answers[kc.id] === kc.correct);

  // Load user progress from database
  const loadUserProgress = async (userId: string) => {
    try {
      const res = await fetch(`/api/progress?userId=${userId}`);
      const data = await res.json();
      
      // Check for API error
      if (data.error) {
        console.error('Progress API error:', data.error);
        return;
      }
      
      if (data.progress && data.progress.length > 0) {
        setUserProgress(data.progress);
        
        // Calculate student stats
        const completed = data.progress.filter((p: any) => p.completed);
        const avgScore = completed.length > 0 ? Math.round(completed.reduce((sum: number, p: any) => sum + (p.score || 0), 0) / completed.length) : 0;
        const avgConf = completed.length > 0 ? completed.reduce((sum: number, p: any) => sum + (p.confidence || 3), 0) / completed.length : 0;
        const totalTime = Math.round(completed.reduce((sum: number, p: any) => sum + (p.time_spent_seconds || 0), 0) / 60);
        
        setStudentStats({
          conceptsCompleted: completed.length,
          totalConcepts: 12,
          avgScore,
          avgConfidence: avgConf,
          totalTimeMinutes: totalTime
        });
        
        const lastCompleted = completed.sort((a: any, b: any) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())[0];
        if (lastCompleted) {
          let foundIndex = 0;
          modules.forEach((m, mi) => {
            m.concepts.forEach((c, ci) => {
              if (c.id === lastCompleted.concept_id) { foundIndex = mi * 100 + ci; }
            });
          });
          const mi = Math.floor(foundIndex / 100);
          const ci = foundIndex % 100;
          if (ci < modules[mi].concepts.length - 1) {
            setCurrentModule(mi); setCurrentConcept(ci + 1);
          } else if (mi < modules.length - 1) {
            setCurrentModule(mi + 1); setCurrentConcept(0);
          }
          setScreen('learning');
        }
      }
    } catch (e) { console.error('Failed to load progress:', e); }
  };

  // Check for existing session
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser({ 
          id: session.user.id, 
          email: session.user.email || '',
          name: session.user.user_metadata?.name
        });
        loadUserProgress(session.user.id);
      }
    });
  }, []);

  const saveProgress = async () => {
    if (!user) return;
    const score = Math.round((concept.knowledgeChecks.filter(kc => answers[kc.id] === kc.correct).length / concept.knowledgeChecks.length) * 100);
    const timeSpent = Math.round((Date.now() - conceptStartTime) / 1000);
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id, conceptId: concept.id, score, confidence: confidenceLevel,
          attempts: wrongAnswerCount + 1, timeSpent, neededHelp: showAdaptiveHelp
        })
      });
      
      if (res.ok) {
        // Update local stats immediately
        setStudentStats(prev => ({
          conceptsCompleted: prev.conceptsCompleted + 1,
          totalConcepts: 12,
          avgScore: prev.conceptsCompleted > 0 
            ? Math.round((prev.avgScore * prev.conceptsCompleted + score) / (prev.conceptsCompleted + 1))
            : score,
          avgConfidence: prev.conceptsCompleted > 0
            ? (prev.avgConfidence * prev.conceptsCompleted + confidenceLevel) / (prev.conceptsCompleted + 1)
            : confidenceLevel,
          totalTimeMinutes: prev.totalTimeMinutes + Math.round(timeSpent / 60)
        }));
      }
    } catch (e) { console.error('Failed to save progress:', e); }
  };

  useEffect(() => {
    if (topRef.current) topRef.current.scrollIntoView({ behavior: 'smooth' });
    setConceptStartTime(Date.now());
  }, [currentConcept, currentModule, screen]);

  // Check if should show adaptive help
  useEffect(() => {
    if (allAnswered && !allCorrect && wrongAnswerCount >= 1 && confidenceLevel <= 2 && !showAdaptiveHelp) {
      setShowAdaptiveHelp(true);
    }
  }, [allAnswered, allCorrect, wrongAnswerCount, confidenceLevel]);

  const handleAnswer = (kcId: string, optionIndex: number, correct: number) => {
    if (answers[kcId] !== undefined) return;
    setAnswers(prev => ({ ...prev, [kcId]: optionIndex }));
    if (optionIndex !== correct) setWrongAnswerCount(prev => prev + 1);
  };

  const playExplanation = async () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    try {
      setTtsLoading(true);
      setTtsError('');
      
      // Build personalized introduction
      const greeting = user?.name ? `${user.name}, ` : '';
      const intro = `${greeting}let me share something fascinating with you. `;
      
      // Use intro + wisdom + good explanation length
      const shortText = intro + concept.wisdom + ". " + concept.explanation.substring(0, 500);
      
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: shortText })
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'TTS failed');
      }
      const data = await res.json();
      if (!data.audio) throw new Error('No audio returned');
      const audio = new Audio(`data:audio/mp3;base64,${data.audio}`);
      audioRef.current = audio;
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => { setIsPlaying(false); setTtsError('Audio playback failed'); };
      setTtsLoading(false);
      setIsPlaying(true);
      audio.play();
    } catch (e: any) {
      console.error('TTS error:', e);
      setTtsLoading(false);
      setIsPlaying(false);
      setTtsError(e.message || 'Voice not available');
    }
  };

  const handleChat = async () => {
    if (!chatInput.trim() || isThinking) return;
    const msg = chatInput.trim();
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: msg }]);
    setIsThinking(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `You are Ky'Orda, a warm cosmic guide teaching chemistry. Current topic: "${concept?.title}". Be friendly, encouraging, use cosmic metaphors. Student asks: ${msg}`,
          conversationHistory: chatHistory.slice(-6)
        })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.message || "Let me think about that..." }]);
    } catch (e) {
      setChatHistory(prev => [...prev, { role: 'assistant', content: "The cosmic connection flickered! Try again." }]);
    } finally { setIsThinking(false); }
  };

  const handleNext = async () => {
    await saveProgress();
    if (currentConcept < module.concepts.length - 1) {
      setCurrentConcept(prev => prev + 1);
    } else if (currentModule < modules.length - 1) {
      setCurrentModule(prev => prev + 1);
      setCurrentConcept(0);
    } else {
      setScreen('complete');
    }
    setAnswers({}); setChatHistory([]); setConfidenceLevel(3); setWrongAnswerCount(0); setShowAdaptiveHelp(false);
    if (audioRef.current) { audioRef.current.pause(); setIsPlaying(false); }
  };

  const handlePrev = () => {
    if (currentConcept > 0) setCurrentConcept(prev => prev - 1);
    else if (currentModule > 0) { setCurrentModule(prev => prev - 1); setCurrentConcept(modules[currentModule - 1].concepts.length - 1); }
    setAnswers({}); setConfidenceLevel(3); setWrongAnswerCount(0); setShowAdaptiveHelp(false);
    if (audioRef.current) { audioRef.current.pause(); setIsPlaying(false); }
  };

  const handleLogout = async () => {
    try {
      console.log('Starting logout process...');
      
      // Stop any playing audio first
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      
      // Sign out from Supabase with full cleanup
      if (supabase) {
        await supabase.auth.signOut({ scope: 'global' });
        console.log('Supabase session cleared');
      }
      
      // Clear all application state
      setUser(null);
      setScreen('learning');
      setCurrentModule(0);
      setCurrentConcept(0);
      setAnswers({});
      setWrongAnswerCount(0);
      setConfidenceLevel(3);
      setShowAdaptiveHelp(false);
      setRatings({});
      setShowChat(false);
      setShowNav(false);
      setChatInput('');
      setChatHistory([]);
      setIsThinking(false);
      setShowFeedback(false);
      setFeedbackText('');
      setIsPlaying(false);
      setTtsLoading(false);
      setTtsError('');
      setWelcomePlayed(false);
      setUserProgress([]);
      setStudentStats({ conceptsCompleted: 0, totalConcepts: 12, avgScore: 0, avgConfidence: 0, totalTimeMinutes: 0 });
      setConceptStartTime(Date.now());
      
      // Force page reload to completely reset state
      setTimeout(() => {
        window.location.reload();
      }, 100);
      
    } catch (error) {
      console.error('Logout error:', error);
      // Force reset and reload even if logout fails
      setUser(null);
      setTimeout(() => {
        window.location.reload();
      }, 100);
    }
  };

  // Login screen
  if (!user) return <LoginScreen onLogin={setUser} />;

  // Welcome screen - Supernova Avatar
  // Stats screen - student's personal analytics
  if (screen === 'stats') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white p-6">
        <div ref={topRef} />
        <div className="max-w-md mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <button onClick={() => setScreen('learning')} className="text-purple-300">← Back</button>
            <h1 className="text-xl font-bold">My Progress</h1>
            <div className="w-16" />
          </div>
          
          <div className="flex justify-center"><NebulaAvatar size="large" /></div>
          
          {user?.name && (
            <p className="text-center text-purple-200 text-lg">
              Great work, {user.name}! 🌟
            </p>
          )}
          
          <StudentStatsPanel stats={studentStats} userName={user?.name} />
          
          <div className="bg-white/10 backdrop-blur rounded-xl p-4 space-y-3">
            <h3 className="font-bold text-lg">Completed Concepts</h3>
            {modules.map((m, mi) => (
              <div key={mi} className="space-y-2">
                <h4 className="text-purple-300 text-sm">{m.title}</h4>
                {m.concepts.map((c, ci) => {
                  const progress = userProgress.find(p => p.concept_id === c.id);
                  const isCompleted = progress?.completed;
                  return (
                    <div key={ci} className={`flex items-center justify-between p-2 rounded-lg ${isCompleted ? 'bg-green-500/20' : 'bg-white/5'}`}>
                      <span className="text-sm">{isCompleted ? '✅' : '⬜'} {c.title}</span>
                      {isCompleted && <span className="text-xs text-green-300">{progress?.score}%</span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          
          <button onClick={() => setScreen('learning')} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 font-bold py-3 rounded-xl">
            Continue Learning
          </button>
        </div>
      </div>
    );
  }

  // Complete screen
  if (screen === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
        <div ref={topRef} />
        <div className="max-w-md mx-auto text-center space-y-6">
          {/* Header with logout */}
          <div className="flex justify-end">
            <button onClick={handleLogout} className="text-gray-500 text-sm hover:text-gray-700">Logout</button>
          </div>
          <div className="flex justify-center"><NebulaAvatar size="large" /></div>
          <h1 className="text-3xl font-bold text-gray-900">🌟 Amazing{user?.name ? `, ${user.name}` : ''}!</h1>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-left">
            <p className="text-gray-700 mb-4">You've completed the cosmic journey - from exploding stars to molecular bonds!</p>
            <p className="text-gray-600 text-sm">You now understand:</p>
            <ul className="text-gray-600 text-sm mt-2 space-y-1">
              <li>✨ How stars created your atoms</li>
              <li>✨ Carbon's structure and electrons</li>
              <li>✨ Where electrons live (orbitals)</li>
              <li>✨ Why atoms bond (energy stability)</li>
              <li>✨ Polar bonds and electronegativity</li>
              <li>✨ Molecular shapes (VSEPR)</li>
              <li>✨ Hybridization</li>
            </ul>
          </div>
          <div className="bg-purple-100 rounded-xl p-4">
            <p className="text-purple-800">⏱️ Journey time: {Math.round((Date.now() - startTime) / 60000)} minutes</p>
          </div>
          <button onClick={() => { setScreen('learning'); setCurrentModule(0); setCurrentConcept(0); }} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg">Explore Again</button>
        </div>
      </div>
    );
  }

  // Learning screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-32">
      <div ref={topRef} />
      <div className="bg-white shadow-md p-4 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex-1">
            <h2 className="text-sm font-bold text-gray-900">{module.title}</h2>
            <p className="text-xs text-gray-600">{concept.title}</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button 
                onClick={playExplanation} 
                disabled={ttsLoading}
                className={`flex items-center space-x-1 px-3 py-2 rounded-full text-sm font-medium transition-all ${
                  ttsLoading ? 'bg-purple-200 text-purple-600' :
                  isPlaying ? 'bg-purple-500 text-white animate-pulse' : 
                  'bg-purple-100 text-purple-700 hover:bg-purple-200'
                }`} 
                title="Listen to explanation"
              >
                <span>{ttsLoading ? '⏳' : isPlaying ? '⏹️' : '🔊'}</span>
                <span className="text-xs">{ttsLoading ? 'Loading...' : isPlaying ? 'Stop' : 'Listen'}</span>
              </button>
              {ttsError && <div className="absolute top-full right-0 mt-1 bg-red-100 text-red-700 text-xs p-2 rounded shadow-lg whitespace-nowrap z-50">{ttsError}</div>}
            </div>
            <NebulaAvatar size="small" isThinking={isThinking} />
            <button 
              onClick={handleLogout} 
              className="bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 px-3 py-1 rounded text-xs font-medium transition-colors border border-gray-300"
              title="Logout"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-4">
        {/* Progress bar with prominent stats button */}
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <span className="text-purple-900 text-sm">Concept {currentConceptIndex + 1} of {totalConcepts}</span>
            <button 
              onClick={() => setScreen('stats')} 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1.5 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all flex items-center space-x-1"
            >
              <span>📊</span>
              <span>My Progress</span>
            </button>
          </div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-purple-900 font-bold">{Math.round(((currentConceptIndex + 1) / totalConcepts) * 100)}% Complete</span>
          </div>
          <div className="h-3 bg-purple-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all" style={{ width: `${((currentConceptIndex + 1) / totalConcepts) * 100}%` }} />
          </div>
          {/* Jump to any concept button */}
          <button 
            onClick={() => setShowNav(!showNav)}
            className="mt-3 w-full text-center text-purple-600 text-sm hover:text-purple-800 flex items-center justify-center space-x-1"
          >
            <span>{showNav ? '▼' : '▶'}</span>
            <span>Jump to any concept</span>
          </button>
        </div>

        {/* Navigation panel */}
        {showNav && (
          <div className="bg-white rounded-xl shadow-lg p-4 max-h-64 overflow-y-auto">
            <p className="text-xs text-gray-500 mb-3">Click any concept to jump there:</p>
            {modules.map((m, mi) => (
              <div key={mi} className="mb-3">
                <p className="text-sm font-bold text-purple-800 mb-1">{m.title}</p>
                <div className="space-y-1 ml-2">
                  {m.concepts.map((c, ci) => {
                    const isCurrent = mi === currentModule && ci === currentConcept;
                    const isCompleted = userProgress.some(p => p.concept_id === c.id && p.completed);
                    return (
                      <button
                        key={c.id}
                        onClick={() => jumpToConcept(mi, ci)}
                        className={`w-full text-left text-xs px-2 py-1.5 rounded transition-all ${
                          isCurrent 
                            ? 'bg-purple-500 text-white' 
                            : isCompleted 
                              ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {isCompleted && !isCurrent && '✓ '}{c.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Ask button */}
        <button onClick={() => setShowChat(true)} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-xl shadow-lg">💬 Ask Ky'Orda</button>

        {/* Wisdom */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-5 border border-amber-200">
          <div className="flex items-center space-x-2 mb-2"><span className="text-2xl">✨</span><h3 className="text-lg font-bold text-gray-900">Cosmic Insight</h3></div>
          <p className="text-gray-700 italic">"{concept.wisdom}"</p>
        </div>

        {/* Visualization */}
        {concept.visualType && (
          <div><h3 className="text-lg font-bold text-gray-900 mb-2">Visualization</h3>{getVisualization(concept.visualType)}</div>
        )}

        {/* Explanation */}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="text-lg font-bold text-gray-900 mb-3">The Story</h3>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{concept.explanation}</div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-sm text-gray-500">Helpful?</span>
            {ratings[concept.id] === undefined ? (
              <div className="flex space-x-2">
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 1 }))} className="p-2 hover:bg-green-100 rounded-full">👍</button>
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 0 }))} className="p-2 hover:bg-red-100 rounded-full">👎</button>
              </div>
            ) : (<span className={ratings[concept.id] === 1 ? 'text-green-500' : 'text-orange-500'}>{ratings[concept.id] === 1 ? '👍 Thanks!' : '👎 Noted!'}</span>)}
          </div>
        </div>

        {/* Confidence */}
        <ConfidenceMeter value={confidenceLevel} onChange={setConfidenceLevel} />

        {/* Questions */}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <div className="flex items-center space-x-2 mb-4"><span className="text-2xl">🎯</span><h3 className="text-lg font-bold text-gray-900">Check Your Understanding</h3></div>
          {concept.knowledgeChecks.map((kc, qIdx) => {
            const answered = answers[kc.id] !== undefined;
            const isCorrect = answers[kc.id] === kc.correct;
            return (
              <div key={kc.id} className="bg-teal-50 rounded-lg p-4 mb-4 last:mb-0">
                <p className="text-teal-900 font-semibold mb-3">{qIdx + 1}. {kc.question}</p>
                <div className="space-y-2">
                  {kc.options.map((opt, oIdx) => {
                    let cls = "w-full text-left px-4 py-3 rounded-lg text-sm transition-all ";
                    if (!answered) cls += "bg-white hover:bg-teal-100 border-2 border-teal-200";
                    else if (answers[kc.id] === oIdx && isCorrect) cls += "bg-green-200 border-2 border-green-500 text-green-900";
                    else if (answers[kc.id] === oIdx) cls += "bg-red-200 border-2 border-red-500 text-red-900";
                    else if (oIdx === kc.correct) cls += "bg-green-100 border-2 border-green-400";
                    else cls += "bg-gray-100 opacity-50 border-2 border-gray-200";
                    return (<button key={oIdx} onClick={() => handleAnswer(kc.id, oIdx, kc.correct)} className={cls} disabled={answered}>{opt}</button>);
                  })}
                </div>
                {answered && (
                  <div className={`mt-3 p-3 rounded-lg ${isCorrect ? 'bg-green-100' : 'bg-amber-100'}`}>
                    <p className="text-sm">{isCorrect ? '🌟 ' : '💫 '}{kc.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex space-x-3">
          <button onClick={handlePrev} disabled={currentModule === 0 && currentConcept === 0} className={`flex-1 py-3 rounded-xl font-bold border-2 ${currentModule === 0 && currentConcept === 0 ? 'border-gray-200 text-gray-300' : 'border-purple-300 text-purple-600 hover:bg-purple-50'}`}>← Back</button>
          <button onClick={handleNext} disabled={!allAnswered} className={`flex-1 py-3 rounded-xl font-bold text-white ${allAnswered ? 'bg-gradient-to-r from-green-500 to-teal-500 shadow-lg' : 'bg-gray-300'}`}>
            {currentModule === modules.length - 1 && currentConcept === module.concepts.length - 1 ? 'Complete! 🌟' : 'Continue →'}
          </button>
        </div>
        {!allAnswered && <p className="text-center text-orange-600 text-sm">Answer all questions to continue</p>}
      </div>

      {/* Feedback button - more visible */}
      <button 
        onClick={() => setShowFeedback(true)} 
        className="fixed bottom-20 right-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg rounded-full px-4 py-2 z-40 flex items-center space-x-1"
      >
        <span>📝</span>
        <span className="text-sm font-medium">Feedback</span>
      </button>

      {/* Adaptive Help Modal */}
      {showAdaptiveHelp && <AdaptiveHelp concept={concept} onClose={() => setShowAdaptiveHelp(false)} />}

      {/* Feedback Modal */}
      {showFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-t-2xl flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Share Your Feedback</h3>
              <button onClick={() => setShowFeedback(false)} className="text-white text-2xl">&times;</button>
            </div>
            <div className="p-4">
              <p className="text-gray-600 text-sm mb-3">Help us improve! What could be better?</p>
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="Your feedback helps us make Ky'Orda better..." className="w-full p-3 border rounded-xl h-32 focus:border-purple-400 focus:outline-none" />
              <button 
                onClick={async () => {
                  if (!feedbackText.trim()) { alert('Please enter some feedback'); return; }
                  try {
                    await fetch('/api/feedback', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        userId: user?.id,
                        userEmail: user?.email,
                        conceptId: concept?.id || 'general',
                        feedback: feedbackText.trim()
                      })
                    });
                    setFeedbackText('');
                    setShowFeedback(false);
                    alert('Thank you for your feedback! 🌟');
                  } catch (e) {
                    alert('Failed to send feedback. Please try again.');
                  }
                }} 
                className="w-full mt-3 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl font-bold hover:opacity-90 transition-all"
              >
                Send Feedback
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md h-[75vh] flex flex-col shadow-2xl">
            <div className="flex items-center space-x-3 p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50 rounded-t-2xl">
              <NebulaAvatar size="small" isThinking={isThinking} />
              <div className="flex-1"><h3 className="font-bold text-gray-900">Ky'Orda</h3><p className="text-xs text-gray-600">{isThinking ? '✨ Thinking...' : 'Ask me anything!'}</p></div>
              <button onClick={() => setShowChat(false)} className="text-gray-500 text-2xl">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatHistory.length === 0 && <div className="text-center text-gray-500 py-8 text-sm">Ask me about {concept.title}! ✨</div>}
              {chatHistory.map((m, i) => (<div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${m.role === 'user' ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' : 'bg-gray-100 text-gray-900'}`}>{m.content}</div></div>))}
              {isThinking && <div className="flex justify-start"><div className="bg-gray-100 p-3 rounded-2xl text-sm animate-pulse">✨ Thinking...</div></div>}
            </div>
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleChat()} placeholder="Ask anything..." className="flex-1 p-3 border rounded-xl" />
                <button onClick={handleChat} disabled={!chatInput.trim() || isThinking} className="px-4 bg-purple-500 text-white rounded-xl disabled:bg-gray-300">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
