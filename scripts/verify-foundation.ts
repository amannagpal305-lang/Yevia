import { PrismaClient } from '@prisma/client';
import { Role } from '../src/lib/types';
import { AuthService } from '../src/lib/auth';
import { RBACService } from '../src/lib/rbac';
import { ServiceRegistry } from '../src/lib/services/service-registry';
import { AIServiceAbstraction } from '../src/lib/ai/provider';
import { PaymentGatewayAdapter } from '../src/lib/payments/adapter';

async function runFoundationCheck() {
  console.log('🧪 Starting YEVIA Foundation Master Verification Suite...\n');

  let passedTests = 0;
  let totalTests = 0;

  function assert(condition: boolean, testName: string) {
    totalTests++;
    if (condition) {
      console.log(`  ✅ PASS: ${testName}`);
      passedTests++;
    } else {
      console.error(`  ❌ FAIL: ${testName}`);
    }
  }

  // 1. JWT Authentication Verification
  console.log('1. Testing JWT Auth Token Generation & Verification (Web + Mobile)');
  const token = AuthService.generateToken({
    userId: 'test-user-123',
    email: 'test@yevia.com',
    name: 'Test User',
    role: Role.PREMIUM_CUSTOMER,
  });
  assert(typeof token === 'string' && token.length > 20, 'JWT Token generated');

  const decoded = AuthService.verifyToken(token);
  assert(decoded !== null && decoded.userId === 'test-user-123', 'JWT Token verified & decoded payload matches');
  assert(decoded?.role === Role.PREMIUM_CUSTOMER, 'Role correctly encoded in token');

  // 2. Server-side RBAC Enforcement
  console.log('\n2. Testing Server-Side Role-Based Access Control (RBAC)');
  assert(RBACService.isPremiumUser(Role.PREMIUM_CUSTOMER) === true, 'PREMIUM_CUSTOMER identified as premium');
  assert(RBACService.isPremiumUser(Role.CUSTOMER) === false, 'CUSTOMER correctly denied premium privileges');
  assert(RBACService.isPremiumUser(Role.ADMIN) === true, 'ADMIN bypasses premium checks');

  // 3. Database Connection & Service Registry
  console.log('\n3. Testing Database Connection & Data-Driven Service Engine');
  const prisma = new PrismaClient();
  try {
    const categories = await prisma.serviceCategory.findMany();
    assert(categories.length >= 5, `Database initialized with ${categories.length} service categories`);

    const priceComparisons = await ServiceRegistry.compareServicePrices();
    assert(priceComparisons.length > 0, `Service registry outputted ${priceComparisons.length} price comparisons`);
  } catch (err: any) {
    console.error('Database check error:', err.message);
    assert(false, 'Database connection & queries');
  } finally {
    await prisma.$disconnect();
  }

  // 4. AI Abstraction Layer
  console.log('\n4. Testing AI Provider Abstraction Layer & Tools');
  const aiResult = await AIServiceAbstraction.processPrompt({
    messages: [{ role: 'user', content: 'Book a cab ride' }],
  });
  assert(typeof aiResult.message === 'string' && aiResult.message.length > 10, 'AI abstraction processed prompt securely');
  assert(aiResult.provider === 'mock', 'AI provider configured via env variable abstraction');

  // 5. Payment Gateway Adapter
  console.log('\n5. Testing Payment Gateway Adapter');
  const payResult = await PaymentGatewayAdapter.processPayment(50, 'USD', 'user-123', 'CARD');
  assert(payResult.success === true, 'Payment adapter processed mock transaction');
  assert(payResult.transactionId.startsWith('tx_yevia_'), 'Transaction ID safely formatted');

  console.log(`\n📊 Test Suite Complete: ${passedTests}/${totalTests} Passed.`);

  if (passedTests === totalTests) {
    console.log('🎉 YEVIA Master Architecture Foundation is 100% Validated!');
    process.exit(0);
  } else {
    console.error('❌ Verification failed. Fix introduced errors.');
    process.exit(1);
  }
}

runFoundationCheck().catch((err) => {
  console.error('Verification script crashed:', err);
  process.exit(1);
});
