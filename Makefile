# COLORS
RED = \033[0;31m
GREEN = \033[0;32m
YELLOW = \033[1;33m
BLUE = \033[0;34m
PURPLE = \033[0;35m
CYAN = \033[0;36m
WHITE = \033[1;37m
RESET = \033[0;0m

DB_LOCAL = docker-compose.dev.yml

###################################################################################################
# Database Commands
###################################################################################################

db-local-start:
	@printf "${YELLOW}Starting local development database...${RESET}\n"
	@docker compose -f $(DB_LOCAL) up -d

db-local-stop:
	@printf "${YELLOW}Stopping local development database...${RESET}\n"
	@docker compose -f $(DB_LOCAL) down

###################################################################################################
# Development Commands
###################################################################################################

dev-local-run: db-local-start
	@printf "${YELLOW}Starting development server...${RESET}\n"
	@pnpm dev

dev-local-stop: db-local-stop
	@printf "${YELLOW}Stopping development server...${RESET}\n"

format:
	@printf "${YELLOW}Formatting the code...${RESET}\n"
	@pnpm format

test:
	@printf "${YELLOW}Running the tests...${RESET}\n"
	@pnpm test

build:
	@printf "${YELLOW}Building the project...${RESET}\n"
	@pnpm build

shadd:
	@if [ -z "${COMP}" ]; then \
		printf "${RED}Error: COMP variable is not set. Please provide a COMP name.${RESET}\n"; \
		exit 1; \
	fi
	@printf "${YELLOW}Adding shadcn component ${COMP} in apps/web${RESET}\n"
	@pnpm --filter web dlx shadcn@latest add ${COMP} -c apps/web

.PHONY: db-local-start db-local-stop dev-local-run dev-local-stop format test build shadd
