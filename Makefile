include .env
export

TEMPLATE = infrastructure/template.yaml

.PHONY: dev build deploy ship infra infra-status destroy

## Local development
dev:
	npm start

## Build production bundle
build:
	npm run build

## Deploy app to S3 + invalidate CloudFront
deploy:
	./bin/deploy.sh

## Push to GitHub and deploy
ship:
	git push origin main
	./bin/deploy.sh

## Deploy infrastructure (S3 + CloudFront + ACM)
infra:
	aws cloudformation deploy \
		--template-file $(TEMPLATE) \
		--stack-name $(STACK_NAME) \
		--region $(AWS_REGION) \
		--no-fail-on-empty-changeset

## Deploy infrastructure with custom domain
infra-domain:
	@read -p "Domain name: " domain; \
	aws cloudformation deploy \
		--template-file $(TEMPLATE) \
		--stack-name $(STACK_NAME) \
		--region $(AWS_REGION) \
		--parameter-overrides DomainName=$$domain \
		--no-fail-on-empty-changeset

## Check stack status and outputs
infra-status:
	aws cloudformation describe-stacks \
		--stack-name $(STACK_NAME) \
		--region $(AWS_REGION) \
		--query "Stacks[0].{Status:StackStatus,Outputs:Outputs}" \
		--output table

## Tear down infrastructure
destroy:
	aws cloudformation delete-stack \
		--stack-name $(STACK_NAME) \
		--region $(AWS_REGION)
	@echo "Stack deletion initiated. Run 'make infra-status' to check progress."
