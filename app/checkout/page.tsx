"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { Check, ChevronRight, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { items, itemCount, subtotal } = useCart();
  const [step, setStep] = useState(1);
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billing, setBilling] = useState({ firstName: "", lastName: "", address1: "", address2: "", zip: "", city: "", state: "" });
  const [payment, setPayment] = useState({ nameOnCard: "", cardNumber: "", expiry: "", cvc: "" });
  const [orderPlaced, setOrderPlaced] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f4f4] py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between border-b border-gray-300 pb-4 md:flex-row md:items-end">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">Checkout</h1>
          <div className="mt-2 text-sm font-medium text-gray-700 md:mt-0">
            Order subtotal ({itemCount} items): <span className="font-bold">${subtotal.toFixed(2)}</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Checkout Steps */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Step 1: Shipping Address */}
            <div className="flex gap-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white font-bold ${step >= 1 ? 'bg-black' : 'bg-gray-300'}`}>
                {step > 1 ? <Check className="h-5 w-5" /> : "1"}
              </div>
              <div className="w-full rounded-xl bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900">Shipping address</h2>
                
                {step === 1 ? (
                  <div className="mt-6">
                    <p className="mb-4 text-xs text-gray-500">*Indicates required field</p>
                    <form className="space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">First Name *</label>
                          <input type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black" required />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Last Name *</label>
                          <input type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black" required />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Address 1 - Street or P.O. Box *</label>
                          <input type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black" required />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Address 2 - Apt, Suite, Floor</label>
                          <input type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black" placeholder="Leave blank if P.O. Box in Address 1" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Zip Code *</label>
                          <input type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black" required />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">City *</label>
                          <input type="text" className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none focus:ring-1 focus:ring-black" required />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">State *</label>
                          <select className="w-full rounded-md border border-gray-300 px-4 py-2 bg-white focus:border-black focus:outline-none focus:ring-1 focus:ring-black" required>
                            <option value="">Select...</option>
                            <option value="CA">California</option>
                            <option value="NY">New York</option>
                            <option value="TX">New York</option>
                            {/* Add more states as needed */}
                          </select>
                        </div>
                      </div>

                      <div className="pt-4">
                        <button 
                          type="button" 
                          onClick={() => setStep(2)}
                          className="w-full bg-black px-8 py-3 text-sm font-bold text-white transition hover:bg-gray-800 sm:w-auto rounded-md"
                        >
                          Continue to shipping method
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="mt-2 text-sm text-gray-600 font-medium cursor-pointer flex items-center justify-between" onClick={() => setStep(1)}>
                    <span>John Doe, 123 Main St, New York, NY 10001</span>
                    <span className="text-black font-semibold underline text-xs">Edit</span>
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Shipping Method */}
            <div className="flex gap-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white font-bold ${step >= 2 ? 'bg-black' : 'bg-gray-300'}`}>
                {step > 2 ? <Check className="h-5 w-5" /> : "2"}
              </div>
              <div className="w-full rounded-xl bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900">Shipping method</h2>

                {step === 2 ? (
                  <div className="mt-6">
                    <form className="space-y-4">
                      <div className="space-y-3">
                        <label className="flex items-center gap-3">
                          <input type="radio" name="shipping" value="standard" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} />
                          <div>
                            <div className="font-bold">Standard Shipping</div>
                            <div className="text-sm text-gray-500">3-5 business days — FREE</div>
                          </div>
                        </label>
                        <label className="flex items-center gap-3">
                          <input type="radio" name="shipping" value="express" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} />
                          <div>
                            <div className="font-bold">Express Shipping</div>
                            <div className="text-sm text-gray-500">1-2 business days — $12.00</div>
                          </div>
                        </label>
                      </div>

                      <div className="pt-4">
                        <button type="button" onClick={() => setStep(3)} className="w-full bg-black px-8 py-3 text-sm font-bold text-white transition hover:bg-gray-800 sm:w-auto rounded-md">Continue to payment</button>
                        <button type="button" onClick={() => setStep(1)} className="ml-3 rounded-md border border-gray-300 px-4 py-3 text-sm font-medium">Back</button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="mt-2 text-sm text-gray-600 font-medium cursor-pointer flex items-center justify-between" onClick={() => setStep(2)}>
                    <span>{shippingMethod === 'standard' ? 'Standard Shipping — FREE' : 'Express Shipping — $12.00'}</span>
                    <span className="text-black font-semibold underline text-xs">Edit</span>
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className="flex gap-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white font-bold ${step >= 3 ? 'bg-black' : 'bg-gray-300'}`}>
                {step > 3 ? <Check className="h-5 w-5" /> : "3"}
              </div>
              <div className="w-full rounded-xl bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900">Payment</h2>

                {step === 3 ? (
                  <div className="mt-6">
                    <form className="space-y-4">
                      <div>
                        <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Name on card</label>
                        <input type="text" value={payment.nameOnCard} onChange={(e) => setPayment({ ...payment, nameOnCard: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Card number</label>
                          <input type="text" inputMode="numeric" value={payment.cardNumber} onChange={(e) => setPayment({ ...payment, cardNumber: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" placeholder="1234 1234 1234 1234" />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">CVC</label>
                          <input type="text" inputMode="numeric" value={payment.cvc} onChange={(e) => setPayment({ ...payment, cvc: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" placeholder="123" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Expiry</label>
                          <input type="text" value={payment.expiry} onChange={(e) => setPayment({ ...payment, expiry: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" placeholder="MM/YY" />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Billing address</label>
                          <div className="flex items-center gap-2">
                            <input id="billingSame" type="checkbox" checked={billingSameAsShipping} onChange={(e) => setBillingSameAsShipping(e.target.checked)} />
                            <label htmlFor="billingSame" className="text-sm text-gray-700">Same as shipping address</label>
                          </div>
                        </div>
                      </div>

                      {!billingSameAsShipping && (
                        <div className="pt-2 border-t border-gray-100">
                          <p className="mb-2 text-sm font-medium text-gray-700">Billing address</p>
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">First Name *</label>
                              <input type="text" value={billing.firstName} onChange={(e) => setBilling({ ...billing, firstName: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Last Name *</label>
                              <input type="text" value={billing.lastName} onChange={(e) => setBilling({ ...billing, lastName: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 mt-3">
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Address 1 *</label>
                              <input type="text" value={billing.address1} onChange={(e) => setBilling({ ...billing, address1: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Address 2</label>
                              <input type="text" value={billing.address2} onChange={(e) => setBilling({ ...billing, address2: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mt-3">
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">Zip Code *</label>
                              <input type="text" value={billing.zip} onChange={(e) => setBilling({ ...billing, zip: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">City *</label>
                              <input type="text" value={billing.city} onChange={(e) => setBilling({ ...billing, city: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-black focus:outline-none" />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-bold uppercase text-gray-700">State *</label>
                              <select value={billing.state} onChange={(e) => setBilling({ ...billing, state: e.target.value })} className="w-full rounded-md border border-gray-300 px-4 py-2 bg-white focus:border-black focus:outline-none">
                                <option value="">Select...</option>
                                <option value="CA">California</option>
                                <option value="NY">New York</option>
                                <option value="TX">Texas</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="pt-4">
                        <button type="button" onClick={() => setStep(4)} className="w-full bg-black px-8 py-3 text-sm font-bold text-white transition hover:bg-gray-800 sm:w-auto rounded-md">Continue to review</button>
                        <button type="button" onClick={() => setStep(2)} className="ml-3 rounded-md border border-gray-300 px-4 py-3 text-sm font-medium">Back</button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <div className="mt-2 text-sm text-gray-600 font-medium cursor-pointer flex items-center justify-between" onClick={() => setStep(3)}>
                    <span>•••• •••• •••• {payment.cardNumber.slice(-4) || '----'}</span>
                    <span className="text-black font-semibold underline text-xs">Edit</span>
                  </div>
                )}
              </div>
            </div>

            {/* Step 4: Review */}
            <div className="flex gap-4">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white font-bold ${step >= 4 ? 'bg-black' : 'bg-gray-300'}`}>
                {step > 4 ? <Check className="h-5 w-5" /> : "4"}
              </div>
              <div className="w-full rounded-xl bg-white p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-gray-900">Review & place order</h2>

                {step === 4 ? (
                  <div className="mt-6 space-y-4">
                    <div className="text-sm text-gray-700">
                      <p className="font-bold">Shipping</p>
                      <p className="mt-1">{shippingMethod === 'standard' ? 'Standard Shipping — FREE' : 'Express Shipping — $12.00'}</p>
                    </div>

                    <div className="text-sm text-gray-700">
                      <p className="font-bold">Billing</p>
                      {billingSameAsShipping ? (
                        <p className="mt-1">Same as shipping</p>
                      ) : (
                        <p className="mt-1">{billing.firstName} {billing.lastName}, {billing.address1} {billing.address2 && `, ${billing.address2}`}, {billing.city}, {billing.state} {billing.zip}</p>
                      )}
                    </div>

                    <div className="text-sm text-gray-700">
                      <p className="font-bold">Payment</p>
                      <p className="mt-1">Card ending in {payment.cardNumber.slice(-4) || '----'}</p>
                    </div>

                    <div className="pt-4 flex gap-3">
                      <button type="button" onClick={() => { setOrderPlaced(true); setStep(5); }} className="bg-black px-6 py-3 text-sm font-bold text-white rounded-md">Place order</button>
                      <button type="button" onClick={() => setStep(3)} className="rounded-md border border-gray-300 px-4 py-3 text-sm font-medium">Back</button>
                    </div>

                    {orderPlaced && (
                      <div className="mt-4 rounded-md bg-green-50 p-4 text-green-800">
                        <p className="font-bold">Thank you — your order has been placed.</p>
                        <p className="text-sm">We sent a confirmation email with your order details.</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-2 text-sm text-gray-600 font-medium cursor-pointer flex items-center justify-between" onClick={() => setStep(4)}>
                    <span>Review and place your order</span>
                    <span className="text-black font-semibold underline text-xs">Edit</span>
                  </div>
                )}
              </div>
            </div>
            
          </div>

          {/* Right Sidebar: Summary */}
          <div className="lg:col-span-4">
            <div className="rounded-xl bg-white p-6 shadow-sm sticky top-8">
              <h2 className="mb-4 text-xl font-bold text-gray-900">Summary</h2>
              
              <div className="mb-6 border-b border-gray-200 pb-4">
                <label className="mb-2 block text-xs font-semibold text-gray-600">Promo code <span className="text-[10px] font-normal text-gray-400">? per order maximum</span></label>
                <div className="flex">
                  <input type="text" placeholder="Enter code" className="w-full rounded-l-md border border-gray-300 px-4 py-2 text-sm focus:border-black focus:outline-none" />
                  <button className="rounded-r-md bg-[#4a5568] px-4 py-2 text-white hover:bg-gray-700 transition">
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-3 text-sm border-b border-gray-200 pb-4 font-medium text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-gray-900 font-semibold uppercase">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated tax</span>
                  <span className="text-gray-900 font-semibold">--</span>
                </div>
              </div>

              <div className="flex justify-between items-center py-4 font-extrabold text-xl">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="mt-1 space-y-1 text-[11px] text-gray-500 border-b border-gray-200 pb-6 mb-6">
                <p>4 interest-free payments of ${(subtotal/4).toFixed(2)} with <span className="font-bold text-black border border-gray-300 rounded px-1 ml-1 text-[10px]">Klarna.</span> <a href="#" className="underline">Learn More</a></p>
                <p>Or 4 interest-free payments of ${(subtotal/4).toFixed(2)} with <span className="font-bold text-black italic ml-1">afterpay</span> <a href="#" className="underline">Learn More</a></p>
              </div>

              <div>
                <h3 className="mb-4 text-md font-bold flex items-center gap-2">
                  <Lock className="h-4 w-4" /> Cart ({itemCount} Items)
                </h3>
                
                <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                  {items.length === 0 ? (
                    <p className="text-sm text-gray-500">Your cart is empty.</p>
                  ) : (
                    items.map((item, index) => (
                      <div key={`${item.id}-${index}`} className="flex gap-4 text-sm">
                        <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-md bg-gray-100 p-2">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={80}
                            height={80}
                            className="object-contain"
                          />
                        </div>
                        <div className="flex w-full flex-col justify-between">
                          <div>
                            <div className="flex justify-between font-bold text-gray-900">
                              <span>{item.name}</span>
                              <span>{item.price}</span>
                            </div>
                            <div className="mt-1 space-y-0.5 text-xs text-gray-500">
                              <p>Brand: {item.brand}</p>
                              <p>Color: {item.colorway || 'Standard'}</p>
                              <p>Size: {item.size || 'M 10.0 / W 11.5'}</p>
                              <p>Quantity: {item.quantity}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
              
            </div>
            
            <div className="mt-6 p-4">
              <h4 className="font-bold text-gray-900 mb-1">Need help?</h4>
              <Link href="#" className="text-sm text-gray-900 font-bold underline mb-4 block hover:text-black">
                Visit our Help Center
              </Link>
              <div className="text-sm text-gray-600 font-medium">
                <p>Call us</p>
                <p>855-427-6657</p>
                <p className="text-xs mt-1 text-gray-500">Mon-Fri 6am-5pm PST</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer sticky bar mimicking image */}
      <div className="bg-[#005fb3] text-white py-4 mt-12 w-full absolute left-0 right-0">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-4 text-sm font-medium">
          <div className="flex items-center justify-center border-2 border-dashed border-white rounded-full h-10 w-10 p-1 text-[10px] text-center leading-tight float-left font-bold italic">
            RUN<br/>HAPPY<br/>PROMISE
          </div>
          <div>
            <p className="font-bold">Take it for a 90-day trial run.</p>
            <p>If you're not happy, we're not happy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
