import { Coordinate } from '../model/coordinate';

import { BitmapShapeItemCoordinates, shapeSize } from './series-markers-utils';

export function drawDiamond(
	ctx: CanvasRenderingContext2D,
	coords: BitmapShapeItemCoordinates,
	size: number
): void {
	const diamondSize = shapeSize('diamond', size);
	const halfSize = ((diamondSize - 1) * coords.pixelRatio) / 2;

	ctx.beginPath();
	ctx.moveTo(coords.x, coords.y - halfSize);
	ctx.lineTo(coords.x - halfSize, coords.y);
	ctx.lineTo(coords.x, coords.y + halfSize);
	ctx.lineTo(coords.x + halfSize, coords.y);
	ctx.closePath();
	ctx.fill();
}

export function hitTestDiamond(
	centerX: Coordinate,
	centerY: Coordinate,
	size: number,
	x: Coordinate,
	y: Coordinate
): boolean {
	const diamondSize = shapeSize('diamond', size);
	const halfSize = (diamondSize - 1) / 2;
	// Diamond = rotated square, so the hit region is a Manhattan-distance ball.
	const xOffset = Math.abs(centerX - x);
	const yOffset = Math.abs(centerY - y);
	return xOffset + yOffset <= halfSize;
}
