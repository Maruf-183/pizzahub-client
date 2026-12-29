function circle(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function drawPizza() {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 600;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#5a1d10";
  ctx.fillRect(0, 0, 800, 600);
  circle(ctx, 400, 300, 270, "#d98a3d");
  circle(ctx, 400, 300, 240, "#c8321e");
  circle(ctx, 400, 300, 225, "#f6c453");

  const scatter = (count: number, radius: number, color: string) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.sqrt(Math.random()) * 180;
      circle(ctx, 400 + Math.cos(angle) * distance, 300 + Math.sin(angle) * distance, radius, color);
    }
  };
  scatter(12, 32, "#b92d1b");
  scatter(18, 11, "#4f7a2a");
  scatter(10, 9, "#2a1b14");

  return new Promise<Blob>((resolve) => canvas.toBlob((blob) => resolve(blob!), "image/jpeg", 0.9));
}