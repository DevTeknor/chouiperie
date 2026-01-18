import { RowDataPacket, ResultSetHeader } from "mysql2";
import * as Shared from "./shared";

export { RowDataPacket, ResultSetHeader };

// Re-export shared types for convenience if needed, 
// though typically we used them via inheritance here.
export * from "./shared";

export interface Role extends Shared.Role, RowDataPacket {}

export interface User extends Shared.User, RowDataPacket {}

export interface Post extends Shared.Post, RowDataPacket {}

export interface AgReport extends Shared.AgReport, RowDataPacket {}

export interface Event extends Shared.Event, RowDataPacket {}

export interface ImageEntity extends Shared.ImageEntity, RowDataPacket {}

export interface Poll extends Shared.Poll, RowDataPacket {}

export interface Announcement extends Shared.Announcement, RowDataPacket {}

export interface PollOption extends Shared.PollOption, RowDataPacket {}

// Generic result types for mutations
export interface OkPacket extends ResultSetHeader {}
