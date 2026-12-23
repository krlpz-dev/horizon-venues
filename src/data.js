const bdcAccess = [
  ['Address', '2 rue de Viarmes, Paris 1'],
  ['Metro', 'Louvre-Rivoli, line 1, 4 min walk'],
  ['Train', 'Châtelet-Les Halles, RER A, B and D, 5 min walk'],
  ['Taxi', 'Gare du Nord, 10 to 20 min'],
];
export const VISITS = [
  {
    id: 'bourse-morning', venue: 'Bourse de Commerce', part: 'Morning', hours: '9 am to 3 pm',
    hero: 'rotunda', pills: ['Paris 1, Louvre and Les Halles', 'Thursday 3 June 2027'],
    intro: 'Guests enter by the golden door and cross the main halls before the museum opens to the public. The conference and a cocktail lunch follow on the lower level.',
    facts: [['284', 'seats in the auditorium'], ['220 m²', 'in the Foyer'], ['5 min', 'walk from Châtelet-Les Halles']],
    day: [['9 am', 'Welcome', '', 30], ['9:30 am', 'Conference', 'Auditorium', 90], ['11 am', 'Break', '', 15], ['11:15 am', 'Conference', 'Auditorium', 90], ['12:45 pm', 'Transfer', '', 15], ['1 pm', 'Cocktail lunch', 'Foyer', 120], ['3 pm', 'Close', '', 0]],
    model: 'bdc', route: 'morning',
    steps: [
      ['Golden door', 'The main entrance, on rue de Viarmes.'],
      ['Main hall', 'Mosaic floor, carved arches and clock doors.'],
      ['Rotunda', 'Tadao Ando\'s concrete cylinder under the glass dome.'],
      ['Auditorium', 'Conference from 9:30 am, on the lower level.'],
      ['Foyer', 'Cocktail lunch from 1 pm.'],
    ],
    film: [
      ['b_front', 'Golden door', 'Guests use the main entrance of the museum.'],
      ['b_hall', 'Main hall', 'At this hour, the museum is still closed to the public.', 1],
      ['b_rotunda', 'Rotunda', 'The painted panorama circles the dome above the concrete.', 1],
      ['b_foyer', 'The Foyer', 'Raw concrete, cast-iron columns and a polished floor.'],
    ],
    rooms: [
      { tag: 'Conference, 9:30 am', title: 'Auditorium', text: 'A hemicycle of 284 seats around a low concrete stage.', img: 'room-auditorium' },
    ],
    access: bdcAccess,
  },
  {
    id: 'bourse-evening', venue: 'Bourse de Commerce', part: 'Afternoon and evening', hours: '3:30 pm to 9:30 pm',
    hero: 'auditorium', pills: ['Paris 1, Louvre and Les Halles', 'Thursday 3 June 2027'],
    intro: 'Guests arrive by a side door on rue de Viarmes and go straight down to the event. The cocktail dinner takes place in the Foyer, or upstairs at La Halle aux Grains.',
    facts: [['284', 'seats in the auditorium'], ['220 m²', 'in the Foyer'], ['5 min', 'walk from Châtelet-Les Halles']],
    day: [['3:30 pm', 'Conference', 'Auditorium', 90], ['5 pm', 'Break', '', 15], ['5:15 pm', 'Conference', 'Auditorium', 90], ['6:45 pm', 'Transfer', '', 15], ['7 pm', 'Cocktail dinner', 'Foyer or La Halle aux Grains', 150], ['9:30 pm', 'Close', '', 0]],
    model: 'bdc', route: 'evening',
    steps: [
      ['Rue de Viarmes', 'Guests arrive along the colonnade.'],
      ['Side entrance', 'A black metal door, away from the museum queue.'],
      ['White staircase', 'Four flights down to the lower level.'],
      ['Auditorium', 'Conference from 3:30 pm.'],
      ['Foyer', 'Cocktail dinner from 7 pm.'],
      ['La Halle aux Grains', 'Or a standing cocktail on the third floor, facing Saint-Eustache.'],
    ],
    film: [
      ['b_street', 'Rue de Viarmes', 'The entrance is on the quiet side of the building.'],
      ['b_door', 'Side entrance', 'The black metal door is for guests only.'],
      ['b_stairs', 'White staircase', 'It leads straight to the lower level.'],
      ['b_foyer', 'The Foyer', 'Raw concrete, cast-iron columns and a polished floor.'],
      ['b_hbar', 'La Halle aux Grains', 'The restaurant of the Bras family, on the third floor.'],
      ['b_hroom', 'Open floor', 'The room is cleared for a standing cocktail.', 1],
      ['b_hview', 'The view', 'Saint-Eustache and the gardens of Les Halles.'],
    ],
    rooms: [
      { tag: 'Conference, 3:30 pm', title: 'Auditorium', text: 'A hemicycle of 284 seats around a low concrete stage.', img: 'room-auditorium' },
    ],
    access: bdcAccess,
  },
  {
    id: 'radio-evening', venue: 'Maison de la Radio', part: 'Afternoon and evening', hours: '3:30 pm to 9:30 pm',
    hero: 'radio', pills: ['Paris 16, on the Seine', 'Studio 105 and Foyer Manessier'],
    intro: 'The conference is in Studio 105, a room built for the stage. The cocktail dinner follows in the Foyer Manessier, behind its tall windows.',
    facts: [['242', 'seats in Studio 105'], ['197', 'seats with a larger stage, front rows folded away'], ['400 m²', 'in the Foyer Manessier']],
    day: [['3:30 pm', 'Conference', 'Studio 105', 90], ['5 pm', 'Break', '', 15], ['5:15 pm', 'Conference', 'Studio 105', 90], ['6:45 pm', 'Transfer', '', 15], ['7 pm', 'Cocktail dinner', 'Foyer Manessier', 150], ['9:30 pm', 'Close', '', 0]],
    model: 'radio', route: 'main',
    steps: [
      ['Main entrance', 'Avenue du Président-Kennedy, facing the Seine.'],
      ['The Agora', 'A glass-roofed atrium at the heart of the building.'],
      ['Foyer Manessier', 'Guests cross it on the way in, and come back for the cocktail dinner from 7 pm.'],
      ['Studio 105', 'Conference from 3:30 pm.'],
    ],
    film: [
      ['r_nave', 'Main hall', 'A planted wall faces the colour of the studios.'],
      ['r_agora', 'The Agora', 'Guests cross the atrium under its glass roof.'],
      ['r_ring', 'The gallery', 'The corridor follows the curve of the building.'],
      ['r_gate', 'To the foyer', 'The Foyer Manessier opens at the end.'],
      ['r_foyer', 'Foyer Manessier', 'A tapestry at one end and tall windows along the side.'],
      ['r_door', 'Studio 105 doors', 'The white doors are at the foot of the staircase.'],
      ['r_105', 'Studio 105', 'The view from the stage.'],
    ],
    panos: [
      ['s105', 'Studio 105', 'From the last row'],
      ['s105stage', 'Studio 105', 'From the stage'],
      ['foyerC2', 'Foyer Manessier', 'Cocktail dinner from 7 pm'],
    ],
    rooms: [
      { tag: 'Conference, 3:30 pm', title: 'Studio 105', text: '242 seats facing a wide wooden stage, or 197 with the front rows folded away.', img: 'room-s105' },
      { tag: 'Cocktail dinner, 7 pm', title: 'Foyer Manessier', text: 'A 400 m² room with tall windows and a tapestry by Alfred Manessier, for up to 300 guests.', img: 'room-manessier' },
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
export const COUNTS = { r_105: 44, b_stairs: 96, r_agora: 30, r_ring: 60, b_foyer: 44, b_front: 36, r_nave: 27, b_street: 30, r_gate: 15, r_door: 40, b_door: 24, r_foyer: 48, b_hbar: 18, b_hroom: 44, b_hview: 36, b_hall: 44, b_rotunda: 44 };
export const FIRST = { r_agora: 40, r_nave: 7 };
