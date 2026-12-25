import { alphabet } from '../data/alphabet';

test('has the 22 letters in order', () => {
  expect(alphabet.map((letter) => letter.character).join('')).toBe('אבגדהוזחטיכלמנסעפצקרשת');
});

test.each(alphabet)('$id: name, animal and words start with the letter', (letter) => {
  expect(letter.words).toHaveLength(4);
  for (const word of [letter.name, letter.animal, ...letter.words]) {
    expect(word[0]).toBe(letter.character);
  }
});
