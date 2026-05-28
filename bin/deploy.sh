#!/bin/bash
set -e

BUCKET="${DEPLOY_BUCKET:?Missing DEPLOY_BUCKET env var}"
REGION="${AWS_REGION:-us-east-1}"
STACK_NAME="${STACK_NAME:-portfolio-site}"

echo "🔨 Building production bundle..."
npm run build

echo "🚀 Syncing to S3..."
aws s3 sync build/ s3://$BUCKET --delete --exclude "assets/*" --region $REGION

# Cache-bust HTML, cache assets long-term
aws s3 cp s3://$BUCKET/index.html s3://$BUCKET/index.html \
  --cache-control "no-cache, no-store, must-revalidate" \
  --content-type "text/html" \
  --metadata-directive REPLACE \
  --region $REGION

# Invalidate CloudFront cache if distribution exists
DISTRIBUTION_ID=$(aws cloudformation describe-stacks \
  --stack-name $STACK_NAME \
  --region $REGION \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" \
  --output text 2>/dev/null || echo "")

if [ -n "$DISTRIBUTION_ID" ] && [ "$DISTRIBUTION_ID" != "None" ]; then
  echo "🌐 Invalidating CloudFront cache..."
  aws cloudfront create-invalidation \
    --distribution-id $DISTRIBUTION_ID \
    --paths "/*" \
    --region $REGION
fi

CF_URL=$(aws cloudformation describe-stacks \
  --stack-name $STACK_NAME \
  --region $REGION \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontURL'].OutputValue" \
  --output text 2>/dev/null || echo "")

echo "✅ Deployed to: ${CF_URL:-https://<cloudfront-distribution>.cloudfront.net}"
