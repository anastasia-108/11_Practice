import { useSelector } from 'react-redux';
import styled from 'styled-components';
import {
	selectModalIsOpen,
	selectModalText,
	selectModalOnConfirm,
	selectModalOnCancel,
} from '../../store/app';
import { PrimaryButton } from '../../utils';

const ModalContainer = styled.div`
	position: fixed;
	z-index: 10;
	top: 0;
	right: 0;
	left: 0;
	bottom: 0;
`;

const Overlay = styled.div`
	display: flex;
	width: 100%;
	height: 100%;
	justify-content: center;
	align-items: center;
	background-color: rgba(0, 0, 0, 0.25);
`;
const Box = styled.div`
	display: grid;
	grid-template-rows: 1fr 1fr;
	width: 300px;
	height: 100px;
	padding: 20px;
	background-color: rgb(255, 255, 255);
	border-radius: 7px;
`;
const H3 = styled.div`
	text-align: center;
	margin-bottom: 10px;
`;

const Buttons = styled.div`
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 5px;
`;

export const Modal = () => {
	const isOpen = useSelector(selectModalIsOpen);
	const text = useSelector(selectModalText);
	const onConfirm = useSelector(selectModalOnConfirm);
	const onCancel = useSelector(selectModalOnCancel);

	if (!isOpen) {
		return null;
	}

	return (
		<ModalContainer>
			<Overlay>
				<Box>
					<H3>{text}</H3>
					<Buttons>
						<PrimaryButton
							onClick={onConfirm}
							title="Да"
							iconClass="fa-sign-out"
							size="18px"
						>
							Да
						</PrimaryButton>
						<PrimaryButton
							onClick={onCancel}
							title="Отмена"
							iconClass="fa-sign-out"
							size="18px"
						>
							Отмена
						</PrimaryButton>
					</Buttons>
				</Box>
			</Overlay>
		</ModalContainer>
	);
};
