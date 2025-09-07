/**
 * 封装的sqlite操作工具
 * @author xueyanjun
 */
import Database from './xsqlite/DataBase.js';

export const open = Database.connect;
export const close = Database.disconnect;
export const isOpen = Database.isconnect;
export const transaction = Database.transaction;
export default {
	open,
	isOpen,
	close,
	transaction
}