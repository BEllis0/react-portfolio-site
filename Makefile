STACK_NAME = portfolio-site
REGION = us-east-1
TEMPLATE = infrastructure/template.yaml

.PHONY: dev build deploy infra infra-status destroy

## Local development
dev:
	npm start

## Build production bundle
build:
	npm run build

## Deploy app to S3 + invalidate CloudFront
deploy:
	./bin/deploy.sh

## Deploy infrastructure (S3 + CloudFront + ACM)
infra:
	aws cloudformation deploy \
		--template-file $(TEMPLATE) \
		--stack-name $(STACK_NAME) \
		--region $(REGION) \
		--no-fail-on-empty-changeset

## Deploy infrastructure with custom domain
infra-domain:
	@read -p "Domain name: " domain; \
	aws cloudformation deploy \
		--template-file $(TEMPLATE) \
		--stack-name $(STACK_NAME) \
		--region $(REGION) \
		--parameter-overrides DomainName=$$domain \
		--no-fail-on-empty-changeset

## Check stack status and outputs
infra-status:
	aws cloudformation describe-stacks \
		--stack-name $(STACK_NAME) \
		--region $(REGION) \
		--query "Stacks[0].{Status:StackStatus,Outputs:Outputs}" \
		--output table

## Tear down infrastructure
destroy:
	aws cloudformation delete-stack \
		--stack-name $(STACK_NAME) \
		--region $(REGION)
	@echo "Stack deletion initiated. Run 'make infra-status' to check progress."
