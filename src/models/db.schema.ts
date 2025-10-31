import { Optional, Model, DataTypes } from "sequelize";
import { sequelize } from "../db/send.request.db";
import { allow } from "joi";

// =====================
// Event model
// =====================
interface EventAttributes {
  id: string;
  name: string;
  total_row: string;
  total_column: number;
  total_seats:number
}

interface EventCreationAttributes extends Optional<EventAttributes, "id"> {}

export class Event
  extends Model<EventAttributes, EventCreationAttributes>
  implements EventAttributes
{
  public id!: string;
  public name!: string;
  public total_row!: string;
  public total_column!: number;
  public total_seats!:number
}

Event.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4, // ✅ to‘g‘ri UUID turi
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    total_row: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    total_column: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    total_seats:{
      type:DataTypes.INTEGER,
      allowNull:false
    }
  },
  {
    sequelize,
    tableName: "events",
    timestamps: true,
  }
);

// =====================
// Bookings model
// =====================
interface BokingsAttributes {
  id: string;
  full_name: string;
  count_mesto: string;
  event_id: string;
  createdAt: string;
}

interface BookingsCreationAttributes
  extends Optional<BokingsAttributes, "id" | "createdAt"> {}

export class Bookings
  extends Model<BokingsAttributes, BookingsCreationAttributes>
  implements BokingsAttributes
{
  public id!: string;
  public event_id!: string;
  public full_name!: string;
  public count_mesto!: string;
  public createdAt!: string;
}

Bookings.init(
  {
    id: {
      type: DataTypes.UUID, // ✅
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    event_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: Event,
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    full_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    count_mesto: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "bookings",
    timestamps: true,
  }
);

// =====================
// Model connect
// =====================
Event.hasMany(Bookings, { foreignKey: "event_id" });
Bookings.belongsTo(Event, { foreignKey: "event_id" }); // ✅
