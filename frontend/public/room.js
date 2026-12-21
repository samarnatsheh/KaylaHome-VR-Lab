import {
  BoxGeometry, EdgesGeometry, Group, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial,
  PlaneGeometry, BackSide,
} from 'three';

// The fixed living room (business rule BR-03), in metres.
// Origin: the centre of the floor. X is the width, Y is up, Z is the depth.
export const ROOM = Object.freeze({ width: 4.4, depth: 3.7, height: 2.75 });

// Builds the floor and the four walls. The walls are one box seen from the inside,
// so from outside the room you can look in like a dolls' house.
export function buildRoom() {
  const room = new Group();
  room.name = 'room';

  const floor = new Mesh(
    new PlaneGeometry(ROOM.width, ROOM.depth),
    new MeshStandardMaterial({ color: 0x8a7458 }));
  floor.rotation.x = -Math.PI / 2;
  floor.name = 'floor';
  room.add(floor);

  const walls = new Mesh(
    new BoxGeometry(ROOM.width, ROOM.height, ROOM.depth),
    new MeshStandardMaterial({ color: 0xd9d2c5, side: BackSide }));
  walls.position.y = ROOM.height / 2;
  walls.name = 'walls';
  room.add(walls);

  const outline = new LineSegments(
    new EdgesGeometry(new BoxGeometry(ROOM.width, ROOM.height, ROOM.depth)),
    new LineBasicMaterial({ color: 0x6f6454 }));
  outline.position.y = ROOM.height / 2;
  room.add(outline);

  return room;
}
