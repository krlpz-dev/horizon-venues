const bdcAccess = [
  ['Address', '2 rue de Viarmes, Paris 1'],
  ['Metro', 'Louvre-Rivoli, line 1, 4 min walk'],
  ['Train', 'Châtelet-Les Halles, RER A, B and D, 5 min walk'],
  ['Taxi', 'Gare du Nord, 10 to 20 min'],
];
export const VISITS = [
  {
    id: 'bourse-morning', venue: 'Bourse de Commerce', part: 'Morning', hours: '10:30 am to 2 pm',
    hero: 'rotunda', pills: ['Paris 1, Louvre and Les Halles', 'Thursday 3 June 2027'],
    intro: 'The plenary takes place in the auditorium, below the rotunda. Lunch is served next door, in the Foyer.',
    facts: [['284', 'seats in the auditorium'], ['220 m²', 'in the Foyer'], ['5 min', 'walk from Châtelet-Les Halles']],
    day: [['10:30 am', 'Plenary', 'Auditorium', 90], ['12 pm', 'Lunch', 'Foyer', 120], ['2 pm', 'Close', '', 0]],
    note: 'Lunch until 2 pm is to confirm with the venue.',
    model: 'bdc', route: 'morning',
    steps: [
      ['Meeting point', 'The main façade on rue de Viarmes.'],
      ['Side entrance', 'Guests follow the façade to a private door.'],
      ['Down to the lower level', 'The route joins the Foyer below the rotunda.'],
      ['Auditorium', 'Plenary from 10:30 am.'],
      ['Foyer', 'Lunch from 12 pm.'],
    ],
    film: [
      ['b_front', 'Main façade', 'Guests meet in front of the golden door.'],
      ['b_walk', 'Rue de Viarmes', 'They follow the stone façade to the side entrance.'],
      ['b_foyer', 'The Foyer', 'Raw concrete, cast-iron columns and a polished floor.'],
    ],
    acts: [
      { tag: '10:30 am', title: 'Plenary', text: 'A hemicycle of 284 seats around a low stage.', from: 'aud_real', to: 'aud_event', zone: [378, 14, 1727, 1046] },
      { tag: '12 pm', title: 'Lunch', text: 'The Line turns green along the curved wall of the Foyer.', to: 'bfoyer_event' },
    ],
    access: bdcAccess,
  },
  {
    id: 'bourse-evening', venue: 'Bourse de Commerce', part: 'Afternoon and evening', hours: '4:30 pm to 9:30 pm',
    hero: 'auditorium', pills: ['Paris 1, Louvre and Les Halles', 'Thursday 3 June 2027'],
    intro: 'Guests arrive by a private door on rue de Viarmes and go straight down to the event.',
    facts: [['284', 'seats in the auditorium'], ['220 m²', 'in the Foyer'], ['5 min', 'walk from Châtelet-Les Halles']],
    day: [['4:30 pm', 'Welcome', 'Foyer', 30], ['5 pm', 'Plenary', 'Auditorium', 90], ['6:45 pm', 'Cocktail dinner', 'Foyer', 165], ['9:30 pm', 'Close', '', 0]],
    note: 'The afternoon slot is to confirm with the venue.',
    model: 'bdc', route: 'evening',
    steps: [
      ['Rue de Viarmes', 'Guests arrive along the colonnade.'],
      ['Private entrance', 'A lit door, away from the museum queue.'],
      ['White staircase', 'Four flights down to the lower level.'],
      ['Auditorium', 'Plenary from 5 pm.'],
      ['Foyer', 'Cocktail dinner from 6:45 pm.'],
    ],
    film: [
      ['b_street', 'Rue de Viarmes', 'The entrance is on the quiet side of the building.'],
      ['b_door', 'Private entrance', 'The lit door is for guests only.'],
      ['b_stairs', 'White staircase', 'It leads straight to the lower level.'],
      ['b_foyer', 'The Foyer', 'Raw concrete, cast-iron columns and a polished floor.'],
    ],
    acts: [
      { tag: '5 pm', title: 'Plenary', text: 'A hemicycle of 284 seats around a low stage.', from: 'aud_real', to: 'aud_event', zone: [378, 14, 1727, 1046] },
      { tag: '6:45 pm', title: 'Cocktail dinner', text: 'The Line turns green along the curved wall of the Foyer.', to: 'bfoyer_event' },
    ],
    access: bdcAccess,
  },
  {
    id: 'radio-evening', venue: 'Maison de la Radio', part: 'Afternoon and evening', hours: '4:30 pm to 9:30 pm',
    hero: 'radio', pills: ['Paris 16, on the Seine', 'Studio 105 and Foyer Bazaine'],
    intro: 'Studio 105 was built for the stage. Its doors open directly onto the Foyer Bazaine.',
    facts: [['237', 'seats in Studio 105'], ['326 m²', 'of flat stage'], ['315 m²', 'in the Foyer Bazaine']],
    day: [['4:30 pm', 'Welcome', 'Foyer Bazaine', 30], ['5 pm', 'Plenary', 'Studio 105', 90], ['6:45 pm', 'Cocktail dinner', 'Foyer Bazaine', 165], ['9:30 pm', 'Close', '', 0]],
    model: 'radio', route: 'main',
    steps: [
      ['Main entrance', 'Avenue du Président-Kennedy, facing the Seine.'],
      ['The Agora', 'A glass-roofed atrium at the heart of the building.'],
      ['The gallery', 'A signed corridor leads around to the foyers.'],
      ['Studio 105', 'Plenary from 5 pm.'],
      ['Foyer Bazaine', 'Cocktail dinner from 6:45 pm.'],
    ],
    film: [
      ['r_nave', 'Main hall', 'A planted wall faces the colour of the studios.'],
      ['r_agora', 'The Agora', 'Guests cross the atrium under its glass roof.'],
      ['r_ring', 'The gallery', 'The corridor follows the curve of the building.'],
      ['r_gate', 'To the foyers', 'The lower foyer opens at the end.'],
      ['r_stairs', 'Foyer Bazaine', 'One floor up, daylight on one side and the mosaic at the end.'],
      ['r_door', 'Studio 105 doors', 'They open straight from the foyer.'],
      ['r_105', 'Studio 105', 'The view from the stage.'],
    ],
    panos: [
      ['s105', 'Studio 105', 'From the last row'],
      ['s105stage', 'Studio 105', 'From the stage'],
      ['foyerC2', 'Lower foyer', 'On the way to Studio 105'],
    ],
    acts: [
      { tag: '5 pm', title: 'Plenary', text: '237 seats facing a wide wooden stage.', from: 's105_empty', to: 's105_event' },
      { tag: '6:45 pm', title: 'Cocktail dinner', text: 'The Line stands along the inner wall, facing the windows.', from: 'baz_real', to: 'baz_event', zone: [20, 36, 1536, 1080] },
    ],
    access: [
      ['Address', '116 avenue du Président-Kennedy, Paris 16'],
      ['Train', 'Avenue du Président Kennedy, RER C, 2 min walk'],
      ['Metro', 'Ranelagh, line 9, 10 min walk'],
      ['Taxi', 'Gare du Nord, 15 to 25 min'],
      ['By car', 'A second entrance opens on the forecourt, above the car park'],
    ],
  },
];
// Frames per clip in site/seq, and the first frame used
export const COUNTS = { r_105: 44, b_stairs: 96, b_walk: 90, r_agora: 30, r_ring: 60, r_stairs: 56, b_foyer: 44, b_front: 36, r_nave: 27, b_street: 30, r_gate: 15, r_door: 30, b_door: 24 };
export const FIRST = { r_agora: 40, r_nave: 7 };
