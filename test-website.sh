#!/bin/bash

# Color codes for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

BASE_URL="http://localhost:3000"

echo "🧪 TESTING EVENT DECOR WEBSITE"
echo "=============================="
echo ""

# Test 1: Home Page
echo -e "${YELLOW}Test 1: Home Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000 -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Home page loads successfully${NC}"
else
  echo -e "${RED}✗ Home page failed: HTTP $response${NC}"
fi
echo ""

# Test 2: Products Page
echo -e "${YELLOW}Test 2: Products Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/products -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Products page loads successfully${NC}"
else
  echo -e "${RED}✗ Products page failed: HTTP $response${NC}"
fi
echo ""

# Test 3: Categories Page
echo -e "${YELLOW}Test 3: Categories Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/categories -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Categories page loads successfully${NC}"
else
  echo -e "${RED}✗ Categories page failed: HTTP $response${NC}"
fi
echo ""

# Test 4: Gallery Page
echo -e "${YELLOW}Test 4: Gallery Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/gallery -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Gallery page loads successfully${NC}"
else
  echo -e "${RED}✗ Gallery page failed: HTTP $response${NC}"
fi
echo ""

# Test 5: About Page
echo -e "${YELLOW}Test 5: About Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/about -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ About page loads successfully${NC}"
else
  echo -e "${RED}✗ About page failed: HTTP $response${NC}"
fi
echo ""

# Test 6: Contact Page
echo -e "${YELLOW}Test 6: Contact Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/contact -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Contact page loads successfully${NC}"
else
  echo -e "${RED}✗ Contact page failed: HTTP $response${NC}"
fi
echo ""

# Test 7: Products API
echo -e "${YELLOW}Test 7: Products API${NC}"
response=$(curl -s -w "%{http_code}" "http://localhost:3000/api/products" -o /tmp/products.json)
if [ "$response" = "200" ]; then
  count=$(python3 -c "import json; data=json.load(open('/tmp/products.json')); print(len(data.get('products', [])))" 2>/dev/null)
  echo -e "${GREEN}✓ Products API works - Found $count products${NC}"
else
  echo -e "${RED}✗ Products API failed: HTTP $response${NC}"
fi
echo ""

# Test 8: Signup API
echo -e "${YELLOW}Test 8: Signup API${NC}"
response=$(curl -s -X POST -H "Content-Type: application/json" \
  -d '{"name":"Test User 2","email":"test2@example.com","password":"TestPass123"}' \
  "http://localhost:3000/api/auth/signup" -w "%{http_code}" -o /tmp/signup.json)
if [ "$response" = "201" ] || [ "$response" = "409" ]; then
  echo -e "${GREEN}✓ Signup API works (HTTP $response)${NC}"
else
  echo -e "${RED}✗ Signup API failed: HTTP $response${NC}"
fi
echo ""

# Test 9: Session API
echo -e "${YELLOW}Test 9: Session API${NC}"
response=$(curl -s -w "%{http_code}" "http://localhost:3000/api/auth/session" -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Session API works${NC}"
else
  echo -e "${RED}✗ Session API failed: HTTP $response${NC}"
fi
echo ""

# Test 10: Login Page
echo -e "${YELLOW}Test 10: Login Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/login -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Login page loads successfully${NC}"
else
  echo -e "${RED}✗ Login page failed: HTTP $response${NC}"
fi
echo ""

# Test 11: Signup Page
echo -e "${YELLOW}Test 11: Signup Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/signup -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Signup page loads successfully${NC}"
else
  echo -e "${RED}✗ Signup page failed: HTTP $response${NC}"
fi
echo ""

# Test 12: Cart Page
echo -e "${YELLOW}Test 12: Cart Page${NC}"
response=$(curl -s -w "%{http_code}" http://localhost:3000/cart -o /dev/null)
if [ "$response" = "200" ]; then
  echo -e "${GREEN}✓ Cart page loads successfully${NC}"
else
  echo -e "${RED}✗ Cart page failed: HTTP $response${NC}"
fi
echo ""

echo "=============================="
echo -e "${GREEN}✓ TESTING COMPLETE${NC}"
