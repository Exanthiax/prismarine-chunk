/* eslint-env mocha */
const assert = require('assert')

for (const [version, mask] of [['26.2', [[0, 0b1000000010]]], ['26.3', [0b10, 0b10]], ['26.4', [0b10, 0b10]], ['26.4.1', [0b10, 0b10]]]) {
  describe('light masks ' + version, () => {
    const registry = require('prismarine-registry')(version)
    const ChunkColumn = require('prismarine-chunk')(registry)
    const nibbles = value => Buffer.alloc(2048, value | (value << 4))

    it('reads and writes the masks of the server', () => {
      const column = new ChunkColumn({ minY: -64, worldHeight: 384 })
      column.loadParsedLight([nibbles(15), nibbles(7)], [], mask, [], [], mask)
      assert.strictEqual(column.getSkyLight({ x: 0, y: -64, z: 0 }), 15)
      assert.strictEqual(column.getSkyLight({ x: 0, y: 64, z: 0 }), 7)
      const dumped = column.dumpLight()
      assert.strictEqual(dumped.skyLight.length, 2)
      assert.deepStrictEqual(dumped.skyLightMask, mask)
      assert.deepStrictEqual(dumped.emptyBlockLightMask, mask)
      assert.deepStrictEqual(dumped.blockLight, [])
    })
  })
}
