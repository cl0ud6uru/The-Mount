// Sunday morning in Mount Washington. Every browser uses the same instant.
export const christmasEndsAt=Date.parse('2026-12-27T08:00:00-05:00')

// Share a uniform so an open game can return to normal without rebuilding
// the town or losing the player's position.
export const winter={value:Date.now()<christmasEndsAt}
export function winterShader(shader,stage='fragmentShader'){
  shader.uniforms.winter=winter
  shader[stage]='uniform bool winter;\n'+shader[stage]
}
