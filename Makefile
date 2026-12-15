.PHONY: dev server

dev:
	cd client && npm run dev

server:
	cd server && node server.js