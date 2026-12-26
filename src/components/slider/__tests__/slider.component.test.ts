import '../slider.js'
import { expect, fixture, html } from '@open-wc/testing'
import sinon from 'sinon'
import type TerraSlider from '../slider.component.js'

describe('<terra-slider>', () => {
    it('should render a component', async () => {
        const el = await fixture(html` <terra-slider></terra-slider> `)

        expect(el).to.exist
    })

    describe('when the Clear button is clicked', () => {
        it('should reset a single slider and emit terra-slider-change', async () => {
            const el = await fixture<TerraSlider>(
                html`<terra-slider min="10" max="50" value="30"></terra-slider>`
            )
            const changeHandler = sinon.spy()
            el.addEventListener('terra-slider-change', changeHandler)

            el.shadowRoot!.querySelector<HTMLButtonElement>('.slider__clear')!.click()

            expect(Number(el.slider.noUiSlider.get())).to.equal(10)
            expect(changeHandler).to.have.been.calledOnce
            expect(changeHandler.firstCall.args[0].detail).to.deep.equal({
                value: 10,
            })
        })

        it('should reset a range slider and emit terra-slider-change', async () => {
            const el = await fixture<TerraSlider>(
                html`<terra-slider
                    mode="range"
                    min="0"
                    max="100"
                    start-value="20"
                    end-value="80"
                ></terra-slider>`
            )
            const changeHandler = sinon.spy()
            el.addEventListener('terra-slider-change', changeHandler)

            el.shadowRoot!.querySelector<HTMLButtonElement>('.slider__clear')!.click()

            expect(
                (el.slider.noUiSlider.get() as string[]).map(Number)
            ).to.deep.equal([0, 100])
            expect(changeHandler).to.have.been.calledOnce
            expect(changeHandler.firstCall.args[0].detail).to.deep.equal({
                startValue: 0,
                endValue: 100,
            })
        })
    })
})
