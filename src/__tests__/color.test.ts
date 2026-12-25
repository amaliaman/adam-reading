import { darken, shiftHue } from '../utils/color';

test('darken keeps the hue and lowers the value by 20%', () => {
  expect(darken('#ffffff')).toBe('#cccccc');
  expect(darken('#ff0000')).toBe('#cc0000');
});

test('shiftHue rotates backwards and wraps around', () => {
  expect(shiftHue('#00ff00', 120)).toBe('#ff0000');
  expect(shiftHue('#ff0000', 120)).toBe('#0000ff');
  expect(shiftHue('#757575', 90)).toBe('#757575');
});

test('shiftHue by 0 returns the same colour', () => {
  expect(shiftHue('#f57f17', 0)).toBe('#f57f17');
});
