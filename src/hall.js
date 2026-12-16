export const tiers = [
  { price: 2500, color: '#606060' },
  { price: 1800, color: '#909090' },
  { price: 1200, color: '#adadad' },
  { price: 800, color: '#ccc' },
]

export const sections = [
  { name: 'Ложи бенуара', x: 165, y: 75 },
  { name: 'Партер', x: 390, y: 75 },
  { name: 'Ложи бенуара', x: 622, y: 75 },
  { name: 'Бельэтаж', x: 61, y: 387 },
  { name: 'Бельэтаж', x: 718, y: 387 },
  { name: 'Балкон', x: 390, y: 421 },
  { name: 'Амфитеатр', x: 390, y: 520 },
]

export const seats = []
export const boxes = []
export const rowLabels = []

function addSeats(section, row, count, tier, getPosition, offset = 0) {
  for (let index = 0; index < count; index++) {
    const number = offset + index + 1
    const [x, y] = getPosition(index)
    seats.push({ id: seats.length, section, row, number, x, y, ...tiers[tier] })
  }
}

const stalls = [10, 10, 10, 10, 12, 11, 12, 12, 11, 11, 11, 9, 8, 5]
stalls.forEach((leftCount, index) => {
  const row = index + 1
  const y = 96 + index * 19.8
  const tier = index < 7 ? 0 : 1
  rowLabels.push({ row, x: 390, y })
  addSeats('Партер', row, leftCount, tier, (i) => {
    const distance = leftCount - 1 - i
    return [367 - distance * 15.2, y + distance ** 2 * 0.1]
  })
  const rightCount = index === 4 ? 11 : leftCount
  addSeats('Партер', row, rightCount, tier, (i) => [412 + i * 15.2, y + i ** 2 * 0.1], leftCount)
})

function addBox(section, row, x, y, count, tier, labelSide) {
  boxes.push({ section, row, x, y, width: count * 12.5 + 6, labelSide })
  addSeats(section, row, count, tier, (i) => [x + (i - (count - 1) / 2) * 12.5, y])
}

for (let i = 0; i < 6; i++) {
  addBox('Ложи бенуара', i + 1, 126 + i * 9, 103 + i * 45, 4, 1, 'left')
  addBox('Ложи бенуара', 16 - i, 653 - i * 9, 103 + i * 45, 4, 1, 'right')
}
const rearBoxes = [237, 318, 460, 541]
rearBoxes.forEach((x, i) => addBox('Ложи бенуара', i + 7, x, 383, 4, 1, 'left'))
for (let i = 0; i < 5; i++) {
  addBox('Бельэтаж', i + 1, 42 + i * 7.3, 139 + i * 50.2, 3, 2, 'right')
  addBox('Бельэтаж', 10 - i, 738 - i * 7.3, 139 + i * 50.2, 3, 2, 'left')
}

for (let i = 0; i < 3; i++) {
  const y = 445 + i * 18
  addSeats('Балкон', i + 1, 8, 2, (j) => [177 + j * 15.3, y + (7 - j) ** 2 * 0.29 + 4])
  addSeats('Балкон', i + 1, 10, 2, (j) => [319 + j * 15.3, y], 8)
  addSeats('Балкон', i + 1, 8, 2, (j) => [491 + j * 15.3, y + j ** 2 * 0.32 + 3], 18)
}

const amphitheatre = [10, 10, 10, 10, 10, 10, 10, 10, 8]
amphitheatre.forEach((count, i) => {
  const y = 544 + i * 17.8
  const outerStart = i >= 7 ? 267 + (i - 7) * 30 : 221 + (i === 6 ? 15 : 0)
  const flank = i === 8 ? 6 : i === 7 ? 8 : count
  const centerCount = i === 8 ? 7 : i === 7 ? 8 : count
  addSeats('Амфитеатр', i + 1, flank, 3, (j) => [outerStart - 71 + j * 15.3, y + (flank - 1 - j) ** 2 * 0.19])
  addSeats('Амфитеатр', i + 1, centerCount, 3, (j) => [319 + j * 15.3 + (i >= 7 ? 15 : 0), y], flank)
  addSeats('Амфитеатр', i + 1, flank, 3, (j) => [625 - (outerStart - 221) - (flank - 1 - j) * 15.3 + (i >= 7 ? 18 : 0), y + j ** 2 * 0.2], flank + centerCount)
})

export function isOccupied(seat, session) {
  return ((seat.id * 83 + session * 37) % 103) < 17
}
