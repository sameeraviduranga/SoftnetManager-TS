import { Button, Dialog, DialogActions, DialogContent, DialogTitle, type ButtonProps } from '@mui/material'
import React, { act, Children } from 'react'

interface CustomDialogProps {
    open: boolean,
    title: string,
    children: React.ReactNode,
    onClose: (value: string) => void,
    actionsButtons?: ActionButtonProps[]

}

interface ActionButtonProps {
    id: string,
    name: string,
    color?: ButtonProps['color'],
    size?: ButtonProps['size'],
    variant?: ButtonProps['variant'],
    startIcon?: ButtonProps['startIcon'],
    endIcon?: ButtonProps['endIcon']
}




function CustomDialog(props: CustomDialogProps) {
    const { open, onClose, children, title, actionsButtons } = props;

    const handleActionButtonClick = (action: string) => {
        onClose(action)
    }

    const handleClose = (value: string) => {
        onClose('')
    }

    return (
        <Dialog open={open} onClose={handleClose} >
            <DialogTitle>{title}</DialogTitle>
            <DialogContent dividers>
                {children}
            </DialogContent>
            <DialogActions>
                {actionsButtons?.map((btn) => (
                    <Button key={btn.id} variant={btn.variant || 'contained'} size={btn.size || 'small'} color={btn.color} onClick={() => handleActionButtonClick(btn.name)} startIcon={btn.startIcon}>{btn.name}</Button>
                ))}
            </DialogActions>
        </Dialog>
    )
}

export default CustomDialog